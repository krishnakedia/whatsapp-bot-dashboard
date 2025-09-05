import { type User, type InsertUser, type Message, type InsertMessage, type BotStatus, type SystemLog, type InsertLog, type Stats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(limit?: number): Promise<Message[]>;
  getMessagesByChat(chatId: string, limit?: number): Promise<Message[]>;
  
  getBotStatus(): Promise<BotStatus | undefined>;
  updateBotStatus(status: Partial<BotStatus>): Promise<BotStatus>;
  
  createLog(log: InsertLog): Promise<SystemLog>;
  getLogs(limit?: number, level?: string): Promise<SystemLog[]>;
  
  getStats(): Promise<Stats | undefined>;
  updateStats(stats: Partial<Stats>): Promise<Stats>;
  incrementStat(field: keyof Pick<Stats, 'messagesSent' | 'messagesReceived' | 'activeChats' | 'apiRequests'>): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, Message>;
  private botStatus: BotStatus | undefined;
  private logs: Map<string, SystemLog>;
  private stats: Stats | undefined;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.logs = new Map();
    
    // Initialize default bot status
    this.botStatus = {
      id: randomUUID(),
      isReady: false,
      isConnected: false,
      qrCode: null,
      sessionId: null,
      lastUpdated: new Date(),
    };
    
    // Initialize default stats
    this.stats = {
      id: randomUUID(),
      messagesSent: 0,
      messagesReceived: 0,
      activeChats: 0,
      apiRequests: 0,
      lastUpdated: new Date(),
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage,
      id, 
      timestamp: new Date(),
      type: insertMessage.type || "text",
      isFromMe: insertMessage.isFromMe || false,
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessages(limit = 50): Promise<Message[]> {
    const messages = Array.from(this.messages.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
    return messages;
  }

  async getMessagesByChat(chatId: string, limit = 50): Promise<Message[]> {
    const messages = Array.from(this.messages.values())
      .filter(msg => msg.from === chatId || msg.to === chatId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
    return messages;
  }

  async getBotStatus(): Promise<BotStatus | undefined> {
    return this.botStatus;
  }

  async updateBotStatus(status: Partial<BotStatus>): Promise<BotStatus> {
    if (this.botStatus) {
      this.botStatus = {
        ...this.botStatus,
        ...status,
        lastUpdated: new Date(),
      };
    } else {
      this.botStatus = {
        id: randomUUID(),
        isReady: false,
        isConnected: false,
        qrCode: null,
        sessionId: null,
        ...status,
        lastUpdated: new Date(),
      };
    }
    return this.botStatus;
  }

  async createLog(insertLog: InsertLog): Promise<SystemLog> {
    const id = randomUUID();
    const log: SystemLog = {
      ...insertLog,
      id,
      timestamp: new Date(),
    };
    this.logs.set(id, log);
    return log;
  }

  async getLogs(limit = 100, level?: string): Promise<SystemLog[]> {
    let logs = Array.from(this.logs.values());
    
    if (level && level !== 'All') {
      logs = logs.filter(log => log.level.toLowerCase() === level.toLowerCase());
    }
    
    return logs
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  async getStats(): Promise<Stats | undefined> {
    return this.stats;
  }

  async updateStats(statsUpdate: Partial<Stats>): Promise<Stats> {
    if (this.stats) {
      this.stats = {
        ...this.stats,
        ...statsUpdate,
        lastUpdated: new Date(),
      };
    } else {
      this.stats = {
        id: randomUUID(),
        messagesSent: 0,
        messagesReceived: 0,
        activeChats: 0,
        apiRequests: 0,
        ...statsUpdate,
        lastUpdated: new Date(),
      };
    }
    return this.stats;
  }

  async incrementStat(field: keyof Pick<Stats, 'messagesSent' | 'messagesReceived' | 'activeChats' | 'apiRequests'>): Promise<void> {
    if (this.stats) {
      this.stats[field] = (this.stats[field] || 0) + 1;
      this.stats.lastUpdated = new Date();
    }
  }
}

export const storage = new MemStorage();
