import type { Business, BusinessRequest, ContentItem, MarketPrice, Member } from "./mock-api";

const baseUrl = "/api";
export interface ChamberSettings {
  chamberName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  allowNewRegistrations: boolean;
  requireApproval: boolean;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ? JSON.stringify(body.error) : `Request failed (${response.status})`);
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const api = {
  getBusinesses: () => request<Business[]>("/businesses"),
  updateBusiness: (id: string, data: Partial<Business>) =>
    request<Business>(`/businesses/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  addBusiness: (data: Omit<Business, "id">) =>
    request<Business>("/businesses", { method: "POST", body: JSON.stringify(data) }),
  deleteBusiness: (id: string) => request<void>(`/businesses/${id}`, { method: "DELETE" }),

  getMembers: () => request<Member[]>("/members"),
  updateMember: (id: string, data: Partial<Member>) =>
    request<Member>(`/members/${id}`, { method: "PATCH", body: JSON.stringify(data) }),

  getMarketPrices: () => request<MarketPrice[]>("/market-prices"),
  refreshMarketPrices: () =>
    request<{ updated: number; providers: string[]; refreshedAt: string }>("/market-prices/refresh", { method: "POST" }),
  updateMarketPrice: (id: string, data: Partial<MarketPrice>) =>
    request<MarketPrice>(`/market-prices/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  addMarketPrice: (data: Omit<MarketPrice, "id" | "updated">) =>
    request<MarketPrice>("/market-prices", { method: "POST", body: JSON.stringify({
      category: "commodity",
      name: data.label,
      price: data.value,
      currency: data.unit.split("/")[0] || "IQD",
      unit: data.unit,
      change: data.change,
      changePercent: data.change,
    }) }),

  getContent: () => request<ContentItem[]>("/content"),
  updateContent: (id: string, data: Partial<ContentItem>) =>
    request<ContentItem>(`/content/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  addContent: (data: Omit<ContentItem, "id">) =>
    request<ContentItem>("/content", { method: "POST", body: JSON.stringify(data) }),

  getRequests: () => request<BusinessRequest[]>("/requests"),
  updateRequest: (id: string, data: Partial<BusinessRequest>) =>
    request<BusinessRequest>(`/requests/${id}`, { method: "PATCH", body: JSON.stringify(data) }),

  getSettings: () => request<ChamberSettings | null>("/settings"),
  updateSettings: (data: ChamberSettings) =>
    request<ChamberSettings>("/settings", { method: "PATCH", body: JSON.stringify(data) }),
};