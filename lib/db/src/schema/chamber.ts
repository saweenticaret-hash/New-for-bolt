import { createInsertSchema } from "drizzle-zod";
import { boolean, date, integer, numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
};

export const businessesTable = pgTable("chamber_businesses", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull().default(""),
  nameKu: text("name_ku").notNull().default(""),
  category: text("category").notNull(),
  city: text("city").notNull().default("Erbil"),
  subcategory: text("subcategory").notNull().default(""),
  description: text("description").notNull().default(""),
  membershipNumber: text("membership_number").notNull().default(""),
  membershipStatus: text("membership_status").notNull().default("active"),
  memberSince: date("member_since", { mode: "string" }),
  expiryDate: date("expiry_date", { mode: "string" }),
  yearsExperience: integer("years_experience").notNull().default(0),
  employees: integer("employees").notNull().default(0),
  address: text("address").notNull().default(""),
  phone: text("phone").notNull().default(""),
  whatsapp: text("whatsapp").notNull().default(""),
  email: text("email").notNull().default(""),
  website: text("website"),
  products: text("products").array().notNull().default([]),
  services: text("services").array().notNull().default([]),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("0"),
  reviewCount: integer("review_count").notNull().default(0),
  isPremium: boolean("is_premium").notNull().default(false),
  isVerified: boolean("is_verified").notNull().default(false),
  owner: text("owner").notNull().default(""),
  lat: numeric("lat", { precision: 10, scale: 6 }).notNull().default("0"),
  lng: numeric("lng", { precision: 10, scale: 6 }).notNull().default("0"),
  workingHours: text("working_hours").notNull().default(""),
  colorAccent: text("color_accent").notNull().default("#1A3A7A"),
  status: text("status").notNull().default("active"),
  ...timestamps,
});

export const marketPricesTable = pgTable("chamber_market_prices", {
  id: text("id").primaryKey(),
  category: text("category").notNull(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull().default(""),
  price: numeric("price", { precision: 14, scale: 4 }).notNull(),
  currency: text("currency").notNull(),
  change: numeric("change", { precision: 14, scale: 4 }).notNull().default("0"),
  changePercent: numeric("change_percent", { precision: 8, scale: 4 }).notNull().default("0"),
  unit: text("unit").notNull().default(""),
  updatedAtLabel: text("updated_at_label").notNull().default(""),
  ...timestamps,
});

export const contentTable = pgTable("chamber_content", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  titleAr: text("title_ar").notNull().default(""),
  titleKu: text("title_ku").notNull().default(""),
  summary: text("summary").notNull().default(""),
  body: text("body").notNull().default(""),
  type: text("type").notNull(),
  category: text("category").notNull().default("news"),
  status: text("status").notNull().default("draft"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  source: text("source").notNull().default("Erbil Chamber of Commerce"),
  readTime: integer("read_time").notNull().default(3),
  ...timestamps,
});

export const eventsTable = pgTable("chamber_events", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  date: date("date", { mode: "string" }).notNull(),
  time: text("time").notNull().default(""),
  location: text("location").notNull().default(""),
  description: text("description").notNull().default(""),
  organizer: text("organizer").notNull().default("Erbil Chamber"),
  registrationOpen: boolean("registration_open").notNull().default(false),
  attendees: integer("attendees").notNull().default(0),
  maxAttendees: integer("max_attendees").notNull().default(0),
  featured: boolean("featured").notNull().default(false),
  ...timestamps,
});

export const membersTable = pgTable("chamber_members", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company").notNull().default(""),
  nameAr: text("name_ar").notNull().default(""),
  category: text("category").notNull().default(""),
  membershipNumber: text("membership_number").notNull().default(""),
  membershipStatus: text("membership_status").notNull().default("active"),
  memberSince: text("member_since").notNull().default(""),
  expiryDate: text("expiry_date").notNull().default(""),
  plan: text("plan").notNull().default("Standard"),
  status: text("status").notNull().default("pending"),
  joined: timestamp("joined", { withTimezone: true }).notNull().defaultNow(),
  ...timestamps,
});

export const requestsTable = pgTable("chamber_requests", {
  id: text("id").primaryKey(),
  type: text("type").notNull().default("supplier"),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  sector: text("sector").notNull().default(""),
  company: text("company").notNull().default(""),
  budget: text("budget").notNull().default(""),
  deadline: text("deadline").notNull().default(""),
  postedAt: timestamp("posted_at", { withTimezone: true }).notNull().defaultNow(),
  responses: integer("responses").notNull().default(0),
  isUrgent: boolean("is_urgent").notNull().default(false),
  status: text("status").notNull().default("new"),
  ...timestamps,
});

export const investmentsTable = pgTable("chamber_investments", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  value: text("value").notNull().default(""),
  location: text("location").notNull().default(""),
  deadline: text("deadline").notNull().default(""),
  description: text("description").notNull().default(""),
  contact: text("contact").notNull().default(""),
  sector: text("sector").notNull().default(""),
  ...timestamps,
});

export const settingsTable = pgTable("chamber_settings", {
  id: integer("id").primaryKey().default(1),
  chamberName: text("chamber_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone").notNull(),
  address: text("address").notNull(),
  allowNewRegistrations: boolean("allow_new_registrations").notNull().default(true),
  requireApproval: boolean("require_approval").notNull().default(true),
  ...timestamps,
});

export const insertBusinessSchema = createInsertSchema(businessesTable).omit({ createdAt: true, updatedAt: true });
export const insertMarketPriceSchema = createInsertSchema(marketPricesTable).omit({ createdAt: true, updatedAt: true });
export const insertContentSchema = createInsertSchema(contentTable).omit({ createdAt: true, updatedAt: true });
export const insertEventSchema = createInsertSchema(eventsTable).omit({ createdAt: true, updatedAt: true });
export const insertMemberSchema = createInsertSchema(membersTable).omit({ createdAt: true, updatedAt: true });
export const insertRequestSchema = createInsertSchema(requestsTable).omit({ createdAt: true, updatedAt: true });
export const insertInvestmentSchema = createInsertSchema(investmentsTable).omit({ createdAt: true, updatedAt: true });
export const insertSettingsSchema = createInsertSchema(settingsTable).omit({ createdAt: true, updatedAt: true });

export type Business = typeof businessesTable.$inferSelect;
export type MarketPrice = typeof marketPricesTable.$inferSelect;
export type ContentItem = typeof contentTable.$inferSelect;
export type ChamberEvent = typeof eventsTable.$inferSelect;
export type Member = typeof membersTable.$inferSelect;
export type ChamberRequest = typeof requestsTable.$inferSelect;
export type Investment = typeof investmentsTable.$inferSelect;
export type ChamberSettings = typeof settingsTable.$inferSelect;

export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type InsertMarketPrice = z.infer<typeof insertMarketPriceSchema>;
export type InsertContentItem = z.infer<typeof insertContentSchema>;
export type InsertChamberEvent = z.infer<typeof insertEventSchema>;
export type InsertMember = z.infer<typeof insertMemberSchema>;
export type InsertChamberRequest = z.infer<typeof insertRequestSchema>;
export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;
export type InsertChamberSettings = z.infer<typeof insertSettingsSchema>;