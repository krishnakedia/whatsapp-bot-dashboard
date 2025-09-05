import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { whatsappService } from "./services/whatsapp";
import { sendMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API endpoint to send a message
  app.post("/api/send-message", async (req, res) => {
    try {
      await storage.incrementStat('apiRequests');
      
      const { to, message } = sendMessageSchema.parse(req.body);
      
      const success = await whatsappService.sendMessage(to, message);
      
      if (success) {
        res.json({ success: true, message: "Message sent successfully" });
      } else {
        res.status(500).json({ success: false, message: "Failed to send message" });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid request data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: error instanceof Error ? error.message : "Internal server error" 
        });
      }
    }
  });

  // API endpoint to get bot status
  app.get("/api/status", async (req, res) => {
    try {
      const status = await storage.getBotStatus();
      const isReady = whatsappService.isReady();
      const isConnected = whatsappService.isConnected();
      
      res.json({
        ready: isReady,
        connected: isConnected,
        status: status,
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to get QR code
  app.get("/api/qr-code", async (req, res) => {
    try {
      const qrCodeDataUrl = await whatsappService.getQRCode();
      
      if (qrCodeDataUrl) {
        res.json({ qrCode: qrCodeDataUrl });
      } else {
        res.json({ qrCode: null, message: "No QR code available" });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to get chats
  app.get("/api/chats", async (req, res) => {
    try {
      await storage.incrementStat('apiRequests');
      
      const chats = await whatsappService.getChats();
      
      res.json({
        chats,
        count: chats.length,
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to get recent messages
  app.get("/api/messages", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const messages = await storage.getMessages(limit);
      
      res.json({ messages });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to get system logs
  app.get("/api/logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const level = req.query.level as string;
      
      const logs = await storage.getLogs(limit, level);
      
      res.json({ logs });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to get statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      
      res.json({ stats });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // API endpoint to restart the WhatsApp client
  app.post("/api/restart", async (req, res) => {
    try {
      await whatsappService.reconnect();
      
      await storage.createLog({
        level: 'INFO',
        message: 'WhatsApp client restart initiated via API',
      });
      
      res.json({ success: true, message: "WhatsApp client restart initiated" });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
