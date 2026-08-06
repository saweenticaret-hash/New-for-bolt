import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, ChamberSettings } from "./api";
import type { Business, BusinessRequest, ContentItem, MarketPrice, Member } from "./mock-api";

export function useBusinesses() {
  return useQuery({ queryKey: ["businesses"], queryFn: api.getBusinesses, refetchOnWindowFocus: true });
}
export function useUpdateBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Business> }) => api.updateBusiness(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] }),
  });
}
export function useAddBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.addBusiness,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] }),
  });
}
export function useDeleteBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.deleteBusiness,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] }),
  });
}

export function useMembers() {
  return useQuery({ queryKey: ["members"], queryFn: api.getMembers, refetchOnWindowFocus: true });
}
export function useUpdateMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Member> }) => api.updateMember(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members"] }),
  });
}

export function useMarketPrices() {
  return useQuery({ queryKey: ["marketPrices"], queryFn: api.getMarketPrices, refetchOnWindowFocus: true });
}
export function useRefreshMarketPrices() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.refreshMarketPrices,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marketPrices"] }),
  });
}
export function useUpdateMarketPrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MarketPrice> }) => api.updateMarketPrice(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marketPrices"] }),
  });
}
export function useAddMarketPrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.addMarketPrice,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marketPrices"] }),
  });
}

export function useContent() {
  return useQuery({ queryKey: ["content"], queryFn: api.getContent, refetchOnWindowFocus: true });
}
export function useUpdateContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ContentItem> }) => api.updateContent(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] }),
  });
}
export function useAddContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.addContent,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] }),
  });
}

export function useRequests() {
  return useQuery({ queryKey: ["requests"], queryFn: api.getRequests, refetchOnWindowFocus: true });
}
export function useUpdateRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<BusinessRequest> }) => api.updateRequest(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["requests"] }),
  });
}

export function useSettings() {
  return useQuery({ queryKey: ["settings"], queryFn: api.getSettings, refetchOnWindowFocus: true });
}
export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ChamberSettings) => api.updateSettings(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] }),
  });
}