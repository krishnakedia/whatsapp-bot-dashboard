import pkg from 'whatsapp-web.js';
const { Client, LocalAuth, MessageMedia } = pkg;
import { storage } from '../storage';
import QRCode from 'qrcode';

export class WhatsAppService {
  private client: Client | null = null;
  private isInitializing = false;

  constructor() {
    this.initializeClient();
  }

  private async initializeClient() {
    if (this.isInitializing || this.client) return;
    
    this.isInitializing = true;
    
    try {
      await storage.createLog({
        level: 'INFO',
        message: 'Initializing WhatsApp client...',
      });

      this.client = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
          headless: true,
          executablePath: '/nix/store/zi4f80l169xlmivz8vja8wlphq74qqk0-chromium-125.0.6422.141/bin/chromium',
          args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
          ],
        },
      });

      this.setupEventListeners();
      await this.client.initialize();
      
    } catch (error) {
      console.error('Failed to initialize WhatsApp client:', error);
      await storage.createLog({
        level: 'ERROR',
        message: `Failed to initialize WhatsApp client: ${error}`,
      });
      this.isInitializing = false;
    }
  }

  private setupEventListeners() {
    if (!this.client) return;

    this.client.on('qr', async (qr) => {
      try {
        await storage.createLog({
          level: 'INFO',
          message: 'QR Code received, scan with your phone',
        });

        await storage.updateBotStatus({
          qrCode: qr,
          isConnected: false,
          isReady: false,
        });
      } catch (error) {
        console.error('Error handling QR code:', error);
      }
    });

    this.client.on('authenticated', async () => {
      await storage.createLog({
        level: 'INFO',
        message: 'WhatsApp client authenticated successfully',
      });

      await storage.updateBotStatus({
        qrCode: null,
        isConnected: true,
        isReady: false,
      });
    });

    this.client.on('ready', async () => {
      this.isInitializing = false;
      
      await storage.createLog({
        level: 'INFO',
        message: 'WhatsApp client is ready!',
      });

      await storage.updateBotStatus({
        isReady: true,
        isConnected: true,
        qrCode: null,
      });
    });

    this.client.on('message_create', async (message) => {
      try {
        await storage.createMessage({
          from: message.from,
          to: message.to || '',
          body: message.body,
          type: message.type,
          isFromMe: message.fromMe,
        });

        if (message.fromMe) {
          await storage.incrementStat('messagesSent');
        } else {
          await storage.incrementStat('messagesReceived');
        }

        await storage.createLog({
          level: 'INFO',
          message: `Message ${message.fromMe ? 'sent to' : 'received from'} ${message.from}`,
        });
      } catch (error) {
        console.error('Error handling message:', error);
      }
    });

    this.client.on('disconnected', async (reason) => {
      await storage.createLog({
        level: 'WARN',
        message: `WhatsApp client disconnected: ${reason}`,
      });

      await storage.updateBotStatus({
        isReady: false,
        isConnected: false,
      });

      // Attempt to reconnect after a delay
      setTimeout(() => {
        this.reconnect();
      }, 5000);
    });
  }

  async sendMessage(to: string, message: string): Promise<boolean> {
    if (!this.client || !this.isReady()) {
      throw new Error('WhatsApp client is not ready');
    }

    try {
      const formattedNumber = this.formatPhoneNumber(to);
      await this.client.sendMessage(formattedNumber, message);
      
      await storage.createLog({
        level: 'INFO',
        message: `Message sent successfully to ${to}`,
      });

      return true;
    } catch (error) {
      await storage.createLog({
        level: 'ERROR',
        message: `Failed to send message to ${to}: ${error}`,
      });
      throw error;
    }
  }

  private formatPhoneNumber(number: string): string {
    // Remove any non-numeric characters except +
    let formatted = number.replace(/[^\d+]/g, '');
    
    // If it doesn't start with +, add country code (assuming US)
    if (!formatted.startsWith('+')) {
      if (formatted.length === 10) {
        formatted = `+1${formatted}`;
      } else if (formatted.length === 11 && formatted.startsWith('1')) {
        formatted = `+${formatted}`;
      }
    }
    
    return `${formatted}@c.us`;
  }

  async getChats() {
    if (!this.client || !this.isReady()) {
      throw new Error('WhatsApp client is not ready');
    }

    try {
      const chats = await this.client.getChats();
      return chats.map(chat => ({
        id: chat.id._serialized,
        name: chat.name,
        isGroup: chat.isGroup,
        unreadCount: chat.unreadCount,
        lastMessage: chat.lastMessage?.body || '',
      }));
    } catch (error) {
      await storage.createLog({
        level: 'ERROR',
        message: `Failed to get chats: ${error}`,
      });
      throw error;
    }
  }

  isReady(): boolean {
    return this.client !== null && this.client.info !== null;
  }

  isConnected(): boolean {
    return this.client !== null;
  }

  async getQRCode(): Promise<string | null> {
    const status = await storage.getBotStatus();
    if (status?.qrCode) {
      try {
        return await QRCode.toDataURL(status.qrCode);
      } catch (error) {
        await storage.createLog({
          level: 'ERROR',
          message: `Failed to generate QR code: ${error}`,
        });
        return null;
      }
    }
    return null;
  }

  async reconnect() {
    if (this.client) {
      await this.client.destroy();
    }
    this.client = null;
    this.isInitializing = false;
    await this.initializeClient();
  }
}

export const whatsappService = new WhatsAppService();
