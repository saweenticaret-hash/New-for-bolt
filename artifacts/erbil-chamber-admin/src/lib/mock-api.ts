import { z } from "zod";

export const BusinessSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameAr: z.string().optional(),
  nameKu: z.string().optional(),
  category: z.string(),
  city: z.string(),
  subcategory: z.string().optional(),
  description: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().optional(),
  website: z.string().nullable().optional(),
  owner: z.string().optional(),
  workingHours: z.string().optional(),
  employees: z.number().optional(),
  yearsExperience: z.number().optional(),
  membershipNumber: z.string().optional(),
  membershipStatus: z.string().optional(),
  products: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
  status: z.enum(["active", "suspended", "pending"]),
  verified: z.boolean(),
  rating: z.number().min(0).max(5),
});
export type Business = z.infer<typeof BusinessSchema>;

export const MemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  company: z.string(),
  plan: z.enum(["Standard", "Premium", "Enterprise"]),
  status: z.enum(["active", "expired", "pending"]),
  joined: z.string(), // ISO date
});
export type Member = z.infer<typeof MemberSchema>;

export const MarketPriceSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.number(),
  unit: z.string(),
  change: z.number(), // percentage
  changePercent: z.number().optional(),
  updated: z.string(),
});
export type MarketPrice = z.infer<typeof MarketPriceSchema>;

export const ContentItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(["news", "event", "announcement"]),
  status: z.enum(["draft", "published", "archived"]),
  published: z.string().optional(),
});
export type ContentItem = z.infer<typeof ContentItemSchema>;

export const RequestSchema = z.object({
  id: z.string(),
  title: z.string(),
  sector: z.string(),
  urgency: z.enum(["low", "medium", "high"]),
  status: z.enum(["new", "reviewing", "approved", "rejected"]),
});
export type BusinessRequest = z.infer<typeof RequestSchema>;

const initialData = {
  businesses: [
    { id: "1", name: "Kurdistan Tech Solutions", category: "Technology", city: "Erbil", status: "active", verified: true, rating: 4.8 },
    { id: "2", name: "Zagros Logistics", category: "Transport", city: "Sulaymaniyah", status: "active", verified: true, rating: 4.5 },
    { id: "3", name: "Erbil Steel Co.", category: "Manufacturing", city: "Erbil", status: "pending", verified: false, rating: 0 },
    { id: "4", name: "Sunrise Retail", category: "Retail", city: "Duhok", status: "suspended", verified: false, rating: 3.2 },
  ] as Business[],
  members: [
    { id: "1", name: "Ahmed Azad", company: "Kurdistan Tech Solutions", plan: "Premium", status: "active", joined: "2023-01-15T00:00:00Z" },
    { id: "2", name: "Sara Majeed", company: "Zagros Logistics", plan: "Enterprise", status: "active", joined: "2022-11-04T00:00:00Z" },
    { id: "3", name: "Omar Tariq", company: "Independent", plan: "Standard", status: "expired", joined: "2021-05-20T00:00:00Z" },
    { id: "4", name: "Lana Hasan", company: "Sunrise Retail", plan: "Standard", status: "pending", joined: "2023-10-10T00:00:00Z" },
  ] as Member[],
  marketPrices: [
    { id: "1", label: "Gold (21k)", value: 85000, unit: "IQD/g", change: 1.2, updated: "2023-10-25T10:00:00Z" },
    { id: "2", label: "USD to IQD", value: 1540, unit: "IQD/USD", change: -0.1, updated: "2023-10-25T10:05:00Z" },
    { id: "3", label: "Brent Crude", value: 88.50, unit: "USD/bbl", change: 2.4, updated: "2023-10-24T18:00:00Z" },
    { id: "4", label: "Steel Rebar", value: 720, unit: "USD/ton", change: 0.0, updated: "2023-10-23T09:00:00Z" },
  ] as MarketPrice[],
  content: [
    { id: "1", title: "New Trade Agreement with UAE", type: "news", status: "published", published: "2023-10-20T00:00:00Z" },
    { id: "2", title: "Annual Business Expo 2024", type: "event", status: "draft" },
    { id: "3", title: "Tax Regulation Updates for Q4", type: "announcement", status: "published", published: "2023-10-15T00:00:00Z" },
  ] as ContentItem[],
  requests: [
    { id: "1", title: "Factory Expansion Permit", sector: "Manufacturing", urgency: "high", status: "new" },
    { id: "2", title: "Import License Renewal", sector: "Trade", urgency: "medium", status: "reviewing" },
    { id: "3", title: "New Branch Registration", sector: "Retail", urgency: "low", status: "approved" },
  ] as BusinessRequest[],
};

// Simple local storage mock API
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const getStorage = <T>(key: string, fallback: T): T => {
  const item = localStorage.getItem(`erbil_chamber_${key}`);
  if (item) {
    try {
      return JSON.parse(item) as T;
    } catch (e) {
      return fallback;
    }
  }
  localStorage.setItem(`erbil_chamber_${key}`, JSON.stringify(fallback));
  return fallback;
};

const setStorage = <T>(key: string, data: T) => {
  localStorage.setItem(`erbil_chamber_${key}`, JSON.stringify(data));
};

export const mockApi = {
  getBusinesses: async () => {
    await delay(400);
    return getStorage("businesses", initialData.businesses);
  },
  updateBusiness: async (id: string, data: Partial<Business>) => {
    await delay(300);
    const list = getStorage("businesses", initialData.businesses);
    const updated = list.map(b => b.id === id ? { ...b, ...data } : b);
    setStorage("businesses", updated);
    return updated.find(b => b.id === id)!;
  },
  addBusiness: async (data: Omit<Business, "id">) => {
    await delay(300);
    const list = getStorage("businesses", initialData.businesses);
    const newBusiness = { ...data, id: Math.random().toString(36).substring(7) };
    setStorage("businesses", [...list, newBusiness]);
    return newBusiness;
  },
  deleteBusiness: async (id: string) => {
    await delay(300);
    const list = getStorage("businesses", initialData.businesses);
    setStorage("businesses", list.filter(b => b.id !== id));
  },
  
  getMembers: async () => {
    await delay(300);
    return getStorage("members", initialData.members);
  },
  updateMember: async (id: string, data: Partial<Member>) => {
    await delay(300);
    const list = getStorage("members", initialData.members);
    const updated = list.map(m => m.id === id ? { ...m, ...data } : m);
    setStorage("members", updated);
    return updated.find(m => m.id === id)!;
  },

  getMarketPrices: async () => {
    await delay(200);
    return getStorage("marketPrices", initialData.marketPrices);
  },
  updateMarketPrice: async (id: string, data: Partial<MarketPrice>) => {
    await delay(200);
    const list = getStorage("marketPrices", initialData.marketPrices);
    const updated = list.map(m => m.id === id ? { ...m, ...data, updated: new Date().toISOString() } : m);
    setStorage("marketPrices", updated);
    return updated.find(m => m.id === id)!;
  },
  addMarketPrice: async (data: Omit<MarketPrice, "id" | "updated">) => {
    await delay(200);
    const list = getStorage("marketPrices", initialData.marketPrices);
    const newItem = { ...data, id: Math.random().toString(36).substring(7), updated: new Date().toISOString() };
    setStorage("marketPrices", [...list, newItem]);
    return newItem;
  },

  getContent: async () => {
    await delay(300);
    return getStorage("content", initialData.content);
  },
  updateContent: async (id: string, data: Partial<ContentItem>) => {
    await delay(300);
    const list = getStorage("content", initialData.content);
    const updated = list.map(c => c.id === id ? { ...c, ...data } : c);
    setStorage("content", updated);
    return updated.find(c => c.id === id)!;
  },
  addContent: async (data: Omit<ContentItem, "id">) => {
    await delay(300);
    const list = getStorage("content", initialData.content);
    const newItem = { ...data, id: Math.random().toString(36).substring(7) };
    setStorage("content", [...list, newItem]);
    return newItem;
  },

  getRequests: async () => {
    await delay(300);
    return getStorage("requests", initialData.requests);
  },
  updateRequest: async (id: string, data: Partial<BusinessRequest>) => {
    await delay(300);
    const list = getStorage("requests", initialData.requests);
    const updated = list.map(r => r.id === id ? { ...r, ...data } : r);
    setStorage("requests", updated);
    return updated.find(r => r.id === id)!;
  },

  getSettings: async () => {
    await delay(200);
    return getStorage("settings", {
      chamberName: "Erbil Chamber of Commerce and Industry",
      contactEmail: "info@erbilchamber.org",
      contactPhone: "+964 750 123 4567",
      address: "Chamber Building, 60m Road, Erbil, Kurdistan Region",
      allowNewRegistrations: true,
      requireApproval: true,
    });
  },
  updateSettings: async (data: any) => {
    await delay(400);
    setStorage("settings", data);
    return data;
  }
};
