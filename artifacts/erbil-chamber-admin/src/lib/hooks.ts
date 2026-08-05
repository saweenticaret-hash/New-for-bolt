import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockApi, Business, Member, MarketPrice, ContentItem, BusinessRequest } from "./mock-api";

export function useBusinesses() {
  return useQuery({ queryKey: ["businesses"], queryFn: mockApi.getBusinesses });
}
export function useUpdateBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Business> }) => mockApi.updateBusiness(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] })
  });
}
export function useAddBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: mockApi.addBusiness,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] })
  });
}
export function useDeleteBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: mockApi.deleteBusiness,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["businesses"] })
  });
}

export function useMembers() {
  return useQuery({ queryKey: ["members"], queryFn: mockApi.getMembers });
}
export function useUpdateMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Member> }) => mockApi.updateMember(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["members"] })
  });
}

export function useMarketPrices() {
  return useQuery({ queryKey: ["marketPrices"], queryFn: mockApi.getMarketPrices });
}
export function useUpdateMarketPrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MarketPrice> }) => mockApi.updateMarketPrice(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marketPrices"] })
  });
}
export function useAddMarketPrice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: mockApi.addMarketPrice,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marketPrices"] })
  });
}

export function useContent() {
  return useQuery({ queryKey: ["content"], queryFn: mockApi.getContent });
}
export function useUpdateContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ContentItem> }) => mockApi.updateContent(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] })
  });
}
export function useAddContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: mockApi.addContent,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] })
  });
}

export function useRequests() {
  return useQuery({ queryKey: ["requests"], queryFn: mockApi.getRequests });
}
export function useUpdateRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<BusinessRequest> }) => mockApi.updateRequest(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["requests"] })
  });
}

export function useSettings() {
  return useQuery({ queryKey: ["settings"], queryFn: mockApi.getSettings });
}
export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: mockApi.updateSettings,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] })
  });
}
