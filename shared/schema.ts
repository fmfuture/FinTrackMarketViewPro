import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const trades = pgTable("trades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  weekStartDate: text("week_start_date").notNull(),
  dayOfWeek: text("day_of_week").notNull(),
  ticket: text("ticket").notNull(),
  openTime: text("open_time").notNull(),
  type: text("type").notNull(),
  size: decimal("size").notNull(),
  item: text("item").notNull(),
  openPrice: decimal("open_price").notNull(),
  stopLoss: decimal("stop_loss"),
  takeProfit: decimal("take_profit"),
  closeTime: text("close_time"),
  closePrice: decimal("close_price"),
  commission: decimal("commission").notNull(),
  swap: decimal("swap").notNull(),
  profitLoss: decimal("profit_loss").notNull(),
  pips: decimal("pips").notNull(),
  durationSeconds: integer("duration_seconds"),
});

export const weeklySummaries = pgTable("weekly_summaries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  weekStartDate: text("week_start_date").notNull().unique(),
  instruments: text("instruments").array(),
  totalTrades: integer("total_trades").notNull(),
  buyPositions: integer("buy_positions").notNull(),
  sellPositions: integer("sell_positions").notNull(),
  firstTradeTime: text("first_trade_time"),
  lastTradeTime: text("last_trade_time"),
  minPositionSize: decimal("min_position_size"),
  maxPositionSize: decimal("max_position_size"),
  stopLossPercentage: decimal("stop_loss_percentage"),
  takeProfitPercentage: decimal("take_profit_percentage"),
  totalCommission: decimal("total_commission").notNull(),
  totalProfitLoss: decimal("total_profit_loss").notNull(),
});

export const tradingHours = pgTable("trading_hours", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  weekStartDate: text("week_start_date").notNull(),
  selectedHours: text("selected_hours").array().notNull(),
});

export const watchlistItems = pgTable("watchlist_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: text("symbol").notNull(),
  name: text("name").notNull(),
  currentPrice: decimal("current_price").notNull(),
  change: decimal("change").notNull(),
  changePercent: decimal("change_percent").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const tradeAnalysis = pgTable("trade_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  weekStartDate: text("week_start_date").notNull(),
  timeframe: text("timeframe").notNull(),
  imageUrl: text("image_url").notNull(),
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
});

export const insertTradeSchema = createInsertSchema(trades).omit({ id: true });
export const insertWeeklySummarySchema = createInsertSchema(weeklySummaries).omit({ id: true });
export const insertTradingHoursSchema = createInsertSchema(tradingHours).omit({ id: true });
export const insertWatchlistItemSchema = createInsertSchema(watchlistItems).omit({ id: true });
export const insertTradeAnalysisSchema = createInsertSchema(tradeAnalysis).omit({ id: true });

export type Trade = typeof trades.$inferSelect;
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type WeeklySummary = typeof weeklySummaries.$inferSelect;
export type InsertWeeklySummary = z.infer<typeof insertWeeklySummarySchema>;
export type TradingHours = typeof tradingHours.$inferSelect;
export type InsertTradingHours = z.infer<typeof insertTradingHoursSchema>;
export type WatchlistItem = typeof watchlistItems.$inferSelect;
export type InsertWatchlistItem = z.infer<typeof insertWatchlistItemSchema>;
export type TradeAnalysis = typeof tradeAnalysis.$inferSelect;
export type InsertTradeAnalysis = z.infer<typeof insertTradeAnalysisSchema>;
