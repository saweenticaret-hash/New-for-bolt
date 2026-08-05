import { Platform } from "react-native";
import { useQuery } from "@tanstack/react-query";
import type { Business, EventItem, Investment, MarketPrice, NewsItem, BusinessRequest } from "@/data/mockData";

export interface ChamberMember {
  id: string;
  name: string;
  nameAr: string;
  company: string;
  category: string;
  membershipNumber: string;
  membershipStatus: string;
  memberSince: string;
  expiryDate: string;
  plan: string;
  status: string;
  joined: string;
}

const configuredBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const apiBaseUrl = configuredBaseUrl
  ?? (Platform.OS === "web"
    ? "/api"
    : `https://${process.env.EXPO_PUBLIC_DOMAIN ?? ""}/api`);

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json() as Promise<T>;
}

export function useChamberBusinesses() {
  return useQuery<Business[]>({
    queryKey: ["chamber", "businesses"],
    queryFn: () => get<Business[]>("/businesses"),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useChamberBusiness(id: string | undefined) {
  return useQuery<Business>({
    queryKey: ["chamber", "businesses", id],
    queryFn: () => get<Business>(`/businesses/${id}`),
    enabled: Boolean(id),
    refetchOnMount: "always",
  });
}

export function useChamberMarketPrices() {
  return useQuery<MarketPrice[]>({
    queryKey: ["chamber", "market-prices"],
    queryFn: () => get<MarketPrice[]>("/market-prices"),
    refetchOnMount: "always",
    refetchInterval: 60_000,
  });
}

export function useChamberContent() {
  return useQuery<NewsItem[]>({
    queryKey: ["chamber", "content"],
    queryFn: () => get<NewsItem[]>("/content"),
    refetchOnMount: "always",
  });
}

export function useChamberEvents() {
  return useQuery<EventItem[]>({
    queryKey: ["chamber", "events"],
    queryFn: () => get<EventItem[]>("/events"),
    refetchOnMount: "always",
  });
}

export function useChamberInvestments() {
  return useQuery<Investment[]>({
    queryKey: ["chamber", "investments"],
    queryFn: () => get<Investment[]>("/investments"),
    refetchOnMount: "always",
  });
}

export function useChamberRequests() {
  return useQuery<BusinessRequest[]>({
    queryKey: ["chamber", "requests"],
    queryFn: () => get<BusinessRequest[]>("/requests"),
    refetchOnMount: "always",
  });
}

export function useChamberMembers() {
  return useQuery<ChamberMember[]>({
    queryKey: ["chamber", "members"],
    queryFn: () => get<ChamberMember[]>("/members"),
    refetchOnMount: "always",
  });
}