import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  from: text("from").notNull(),
  to: text("to").notNull(),
  body: text("body").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  type: text("type").notNull().default("text"),
  isFromMe: boolean("is_from_me").notNull().default(false),
});

export const botStatus = pgTable("bot_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  isReady: boolean("is_ready").notNull().default(false),
  isConnected: boolean("is_connected").notNull().default(false),
  qrCode: text("qr_code"),
  sessionId: text("session_id"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const systemLogs = pgTable("system_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  level: text("level").notNull(),
  message: text("message").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const stats = pgTable("stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  messagesSent: integer("messages_sent").notNull().default(0),
  messagesReceived: integer("messages_received").notNull().default(0),
  activeChats: integer("active_chats").notNull().default(0),
  apiRequests: integer("api_requests").notNull().default(0),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  from: true,
  to: true,
  body: true,
  type: true,
  isFromMe: true,
});

export const sendMessageSchema = z.object({
  to: z.string().min(1, "Recipient is required"),
  message: z.string().min(1, "Message is required"),
});

export const insertLogSchema = createInsertSchema(systemLogs).pick({
  level: true,
  message: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type SendMessage = z.infer<typeof sendMessageSchema>;
export type BotStatus = typeof botStatus.$inferSelect;
export type SystemLog = typeof systemLogs.$inferSelect;
export type InsertLog = z.infer<typeof insertLogSchema>;
export type Stats = typeof stats.$inferSelect;
