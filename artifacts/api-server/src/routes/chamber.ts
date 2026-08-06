import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import {
  db,
  businessesTable,
  marketPricesTable,
  contentTable,
  eventsTable,
  investmentsTable,
  membersTable,
  requestsTable,
  settingsTable,
} from "@workspace/db";
import { refreshMarketPrices } from "../services/market-sync";

const router: IRouter = Router();

const idParam = z.object({ id: z.string().min(1) });
const businessInput = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  city: z.string().optional(),
  nameAr: z.string().optional(),
  nameKu: z.string().optional(),
  subcategory: z.string().optional(),
  description: z.string().optional(),
  membershipNumber: z.string().optional(),
  membershipStatus: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().optional(),
  website: z.string().nullable().optional(),
  employees: z.coerce.number().int().min(0).optional(),
  yearsExperience: z.coerce.number().int().min(0).optional(),
  products: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
  rating: z.coerce.number().optional(),
  reviewCount: z.coerce.number().optional(),
  isPremium: z.boolean().optional(),
  isVerified: z.boolean().optional(),
  verified: z.boolean().optional(),
  owner: z.string().optional(),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
  workingHours: z.string().optional(),
  colorAccent: z.string().optional(),
  status: z.enum(["active", "pending", "suspended"]).optional(),
});
const marketInput = z.object({
  category: z.string().min(1),
  name: z.string().min(1),
  label: z.string().optional(),
  nameAr: z.string().optional(),
  price: z.coerce.number(),
  value: z.coerce.number().optional(),
  currency: z.string().min(1),
  change: z.coerce.number().optional(),
  changePercent: z.coerce.number().optional(),
  unit: z.string().optional(),
  updatedAtLabel: z.string().optional(),
  updated: z.string().optional(),
});
const partial = <T extends z.AnyZodObject>(schema: T) => schema.partial();

const numberValue = (value: string | number | null | undefined) => Number(value ?? 0);
const serializeBusiness = (row: typeof businessesTable.$inferSelect) => ({
  ...row,
  verified: row.isVerified,
  rating: numberValue(row.rating),
  lat: numberValue(row.lat),
  lng: numberValue(row.lng),
});
const serializeMarket = (row: typeof marketPricesTable.$inferSelect) => ({
  ...row,
  label: row.name,
  value: numberValue(row.price),
  price: numberValue(row.price),
  change: numberValue(row.change),
  changePercent: numberValue(row.changePercent),
  updated: row.updatedAtLabel || row.updatedAt.toISOString(),
  updatedAt: row.updatedAtLabel || row.updatedAt.toISOString(),
});
const businessDbValues = (data: Record<string, unknown>) => {
  const { verified, ...rest } = data;
  return { ...rest, ...(verified === undefined ? {} : { isVerified: verified }) } as Record<string, unknown>;
};
const marketDbValues = (data: Record<string, unknown>) => {
  const { label, value, updated, ...rest } = data;
  return {
    ...rest,
    ...(label === undefined ? {} : { name: label }),
    ...(value === undefined ? {} : { price: value }),
    ...(updated === undefined ? {} : { updatedAtLabel: updated }),
  } as Record<string, unknown>;
};
const serializeContent = (row: typeof contentTable.$inferSelect) => ({
  ...row,
  content: row.body,
  published: row.publishedAt?.toISOString(),
  publishedAt: row.publishedAt?.toISOString(),
});
const serializeEvent = (row: typeof eventsTable.$inferSelect) => ({
  ...row,
  maxAttendees: row.maxAttendees ?? 0,
});
const serializeInvestment = (row: typeof investmentsTable.$inferSelect) => ({
  ...row,
});
const serializeRequest = (row: typeof requestsTable.$inferSelect) => ({
  ...row,
  urgency: row.isUrgent ? "high" : "medium",
});

function parseBody<T>(schema: z.ZodType<T>, body: unknown, res: Parameters<Parameters<IRouter["post"]>[1]>[1]) {
  const result = schema.safeParse(body);
  if (!result.success) {
    res.status(400).json({ error: result.error.flatten() });
    return null;
  }
  return result.data;
}

router.get("/businesses", async (_req, res): Promise<void> => {
  const rows = await db.select().from(businessesTable).orderBy(desc(businessesTable.updatedAt));
  res.json(rows.map(serializeBusiness));
});

router.get("/businesses/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid business id" }); return; }
  const [row] = await db.select().from(businessesTable).where(eq(businessesTable.id, params.data.id));
  if (!row) { res.status(404).json({ error: "Business not found" }); return; }
  res.json(serializeBusiness(row));
});

router.post("/businesses", async (req, res): Promise<void> => {
  const data = parseBody(businessInput, req.body, res);
  if (!data) return;
  const [row] = await db.insert(businessesTable).values({
    id: randomUUID(),
    ...businessDbValues(data),
    city: data.city ?? "Erbil",
    rating: String(data.rating ?? 0),
    lat: String(data.lat ?? 0),
    lng: String(data.lng ?? 0),
  } as any).returning();
  res.status(201).json(serializeBusiness(row));
});

router.patch("/businesses/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  const data = parseBody(partial(businessInput), req.body, res);
  if (!params.success || !data) { if (!params.success) res.status(400).json({ error: "Invalid business id" }); return; }
  const normalized = businessDbValues(data as Record<string, unknown>);
  const update = {
    ...normalized,
    ...(normalized.rating === undefined ? {} : { rating: String(normalized.rating) }),
    ...(normalized.lat === undefined ? {} : { lat: String(normalized.lat) }),
    ...(normalized.lng === undefined ? {} : { lng: String(normalized.lng) }),
  };
  const [row] = await db.update(businessesTable).set(update as any).where(eq(businessesTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Business not found" }); return; }
  res.json(serializeBusiness(row));
});

router.delete("/businesses/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid business id" }); return; }
  const [row] = await db.delete(businessesTable).where(eq(businessesTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Business not found" }); return; }
  res.sendStatus(204);
});

router.get("/market-prices", async (_req, res): Promise<void> => {
  const rows = await db.select().from(marketPricesTable).orderBy(marketPricesTable.category, marketPricesTable.name);
  res.json(rows.map(serializeMarket));
});

router.post("/market-prices/refresh", async (_req, res): Promise<void> => {
  try {
    res.json(await refreshMarketPrices());
  } catch (error) {
    res.status(502).json({
      error: "Live market providers are temporarily unavailable",
      detail: error instanceof Error ? error.message : "Unknown provider error",
    });
  }
});

router.post("/market-prices", async (req, res): Promise<void> => {
  const data = parseBody(marketInput, req.body, res);
  if (!data) return;
  const normalized = marketDbValues(data as Record<string, unknown>);
  const [row] = await db.insert(marketPricesTable).values({ id: randomUUID(), ...normalized, price: String(normalized.price ?? 0), change: String(normalized.change ?? 0), changePercent: String(normalized.changePercent ?? 0) } as any).returning();
  res.status(201).json(serializeMarket(row));
});

router.patch("/market-prices/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  const data = parseBody(partial(marketInput), req.body, res);
  if (!params.success || !data) { if (!params.success) res.status(400).json({ error: "Invalid market price id" }); return; }
  const normalized = marketDbValues(data as Record<string, unknown>);
  const update = {
    ...normalized,
    ...(normalized.price === undefined ? {} : { price: String(normalized.price) }),
    ...(normalized.change === undefined ? {} : { change: String(normalized.change) }),
    ...(normalized.changePercent === undefined ? {} : { changePercent: String(normalized.changePercent) }),
    updatedAtLabel: new Date().toISOString(),
  };
  const [row] = await db.update(marketPricesTable).set(update as any).where(eq(marketPricesTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Market price not found" }); return; }
  res.json(serializeMarket(row));
});

router.get("/content", async (_req, res): Promise<void> => {
  const rows = await db.select().from(contentTable).orderBy(desc(contentTable.updatedAt));
  res.json(rows.map(serializeContent));
});

router.post("/content", async (req, res): Promise<void> => {
  const data = z.object({ title: z.string().min(1), type: z.string(), status: z.string().default("draft") }).safeParse(req.body);
  if (!data.success) { res.status(400).json({ error: data.error.flatten() }); return; }
  const [row] = await db.insert(contentTable).values({ id: randomUUID(), ...data.data }).returning();
  res.status(201).json(serializeContent(row));
});

router.patch("/content/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: "Invalid content id" }); return; }
  const data = z.object({ title: z.string().optional(), status: z.string().optional(), published: z.string().nullable().optional() }).safeParse(req.body);
  if (!data.success) { res.status(400).json({ error: data.error.flatten() }); return; }
  const [row] = await db.update(contentTable).set({
    ...(data.data.title === undefined ? {} : { title: data.data.title }),
    ...(data.data.status === undefined ? {} : { status: data.data.status }),
    ...(data.data.published === undefined ? {} : { publishedAt: data.data.published ? new Date(data.data.published) : null }),
  }).where(eq(contentTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Content not found" }); return; }
  res.json(serializeContent(row));
});

router.get("/events", async (_req, res): Promise<void> => {
  const rows = await db.select().from(eventsTable).orderBy(eventsTable.date);
  res.json(rows.map(serializeEvent));
});
router.get("/investments", async (_req, res): Promise<void> => {
  const rows = await db.select().from(investmentsTable).orderBy(investmentsTable.deadline);
  res.json(rows.map(serializeInvestment));
});

router.get("/members", async (_req, res): Promise<void> => {
  res.json(await db.select().from(membersTable).orderBy(desc(membersTable.updatedAt)));
});
router.patch("/members/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  const data = z.object({ status: z.string().optional(), plan: z.string().optional() }).safeParse(req.body);
  if (!params.success || !data.success) { res.status(400).json({ error: "Invalid member update" }); return; }
  const [row] = await db.update(membersTable).set(data.data).where(eq(membersTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Member not found" }); return; }
  res.json(row);
});

router.get("/requests", async (_req, res): Promise<void> => {
  const rows = await db.select().from(requestsTable).orderBy(desc(requestsTable.updatedAt));
  res.json(rows.map(serializeRequest));
});
router.patch("/requests/:id", async (req, res): Promise<void> => {
  const params = idParam.safeParse(req.params);
  const data = z.object({ status: z.string().optional() }).safeParse(req.body);
  if (!params.success || !data.success) { res.status(400).json({ error: "Invalid request update" }); return; }
  const [row] = await db.update(requestsTable).set(data.data).where(eq(requestsTable.id, params.data.id)).returning();
  if (!row) { res.status(404).json({ error: "Request not found" }); return; }
  res.json(serializeRequest(row));
});

router.get("/settings", async (_req, res): Promise<void> => {
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.id, 1));
  res.json(row ?? null);
});
router.patch("/settings", async (req, res): Promise<void> => {
  const data = z.object({
    chamberName: z.string(), contactEmail: z.string(), contactPhone: z.string(), address: z.string(),
    allowNewRegistrations: z.boolean(), requireApproval: z.boolean(),
  }).safeParse(req.body);
  if (!data.success) { res.status(400).json({ error: data.error.flatten() }); return; }
  const [row] = await db.insert(settingsTable).values({ id: 1, ...data.data }).onConflictDoUpdate({ target: settingsTable.id, set: data.data }).returning();
  res.json(row);
});

export default router;