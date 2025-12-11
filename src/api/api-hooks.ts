/**
 * React Query hooks for api API
 * Auto-generated from OpenAPI spec: https://tas-order.coddins.com/swagger/v1/swagger.json
 * Generated at: 2025-12-11T14:55:03.524Z
 */

import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import type { paths } from './api';

// ============================================
// Query Keys Factory
// ============================================
export const apiKeys = {
  all: ['api'] as const,
  bioblend: {
    all: () => [...apiKeys.all, 'bioblend'] as const,
    lists: () => [...apiKeys.bioblend.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.bioblend.lists(), filters] as const,
    details: () => [...apiKeys.bioblend.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.bioblend.details(), id] as const,
  },
  bookmark: {
    all: () => [...apiKeys.all, 'bookmark'] as const,
    lists: () => [...apiKeys.bookmark.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.bookmark.lists(), filters] as const,
    details: () => [...apiKeys.bookmark.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.bookmark.details(), id] as const,
  },
  coa: {
    all: () => [...apiKeys.all, 'coa'] as const,
    lists: () => [...apiKeys.coa.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.coa.lists(), filters] as const,
    details: () => [...apiKeys.coa.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.coa.details(), id] as const,
  },
  distance: {
    all: () => [...apiKeys.all, 'distance'] as const,
    lists: () => [...apiKeys.distance.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.distance.lists(), filters] as const,
    details: () => [...apiKeys.distance.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.distance.details(), id] as const,
  },
  api: {
    all: () => [...apiKeys.all, 'api'] as const,
    lists: () => [...apiKeys.api.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.api.lists(), filters] as const,
    details: () => [...apiKeys.api.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.api.details(), id] as const,
  },
  estimates: {
    all: () => [...apiKeys.all, 'estimates'] as const,
    lists: () => [...apiKeys.estimates.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.estimates.lists(), filters] as const,
    details: () => [...apiKeys.estimates.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.estimates.details(), id] as const,
  },
  estimateshipments: {
    all: () => [...apiKeys.all, 'estimateshipments'] as const,
    lists: () => [...apiKeys.estimateshipments.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.estimateshipments.lists(), filters] as const,
    details: () => [...apiKeys.estimateshipments.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.estimateshipments.details(), id] as const,
  },
  history: {
    all: () => [...apiKeys.all, 'history'] as const,
    lists: () => [...apiKeys.history.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.history.lists(), filters] as const,
    details: () => [...apiKeys.history.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.history.details(), id] as const,
  },
  iteneraryactivity: {
    all: () => [...apiKeys.all, 'iteneraryactivity'] as const,
    lists: () => [...apiKeys.iteneraryactivity.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.iteneraryactivity.lists(), filters] as const,
    details: () => [...apiKeys.iteneraryactivity.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.iteneraryactivity.details(), id] as const,
  },
  overwriteshipment: {
    all: () => [...apiKeys.all, 'overwriteshipment'] as const,
    lists: () => [...apiKeys.overwriteshipment.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.overwriteshipment.lists(), filters] as const,
    details: () => [...apiKeys.overwriteshipment.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.overwriteshipment.details(), id] as const,
  },
  pl: {
    all: () => [...apiKeys.all, 'pl'] as const,
    lists: () => [...apiKeys.pl.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.pl.lists(), filters] as const,
    details: () => [...apiKeys.pl.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.pl.details(), id] as const,
  },
  quotation: {
    all: () => [...apiKeys.all, 'quotation'] as const,
    lists: () => [...apiKeys.quotation.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.quotation.lists(), filters] as const,
    details: () => [...apiKeys.quotation.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.quotation.details(), id] as const,
  },
  routing: {
    all: () => [...apiKeys.all, 'routing'] as const,
    lists: () => [...apiKeys.routing.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.routing.lists(), filters] as const,
    details: () => [...apiKeys.routing.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.routing.details(), id] as const,
  },
  shipments: {
    all: () => [...apiKeys.all, 'shipments'] as const,
    lists: () => [...apiKeys.shipments.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.shipments.lists(), filters] as const,
    details: () => [...apiKeys.shipments.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.shipments.details(), id] as const,
  },
  statusengine: {
    all: () => [...apiKeys.all, 'statusengine'] as const,
    lists: () => [...apiKeys.statusengine.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.statusengine.lists(), filters] as const,
    details: () => [...apiKeys.statusengine.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.statusengine.details(), id] as const,
  },
  tci: {
    all: () => [...apiKeys.all, 'tci'] as const,
    lists: () => [...apiKeys.tci.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.tci.lists(), filters] as const,
    details: () => [...apiKeys.tci.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.tci.details(), id] as const,
  },
  tco: {
    all: () => [...apiKeys.all, 'tco'] as const,
    lists: () => [...apiKeys.tco.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.tco.lists(), filters] as const,
    details: () => [...apiKeys.tco.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.tco.details(), id] as const,
  },
  timecharterclaim: {
    all: () => [...apiKeys.all, 'timecharterclaim'] as const,
    lists: () => [...apiKeys.timecharterclaim.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.timecharterclaim.lists(), filters] as const,
    details: () => [...apiKeys.timecharterclaim.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.timecharterclaim.details(), id] as const,
  },
  vesselreport: {
    all: () => [...apiKeys.all, 'vesselreport'] as const,
    lists: () => [...apiKeys.vesselreport.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.vesselreport.lists(), filters] as const,
    details: () => [...apiKeys.vesselreport.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.vesselreport.details(), id] as const,
  },
  voyage: {
    all: () => [...apiKeys.all, 'voyage'] as const,
    lists: () => [...apiKeys.voyage.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.voyage.lists(), filters] as const,
    details: () => [...apiKeys.voyage.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.voyage.details(), id] as const,
  },
  itinerary: {
    all: () => [...apiKeys.all, 'itinerary'] as const,
    lists: () => [...apiKeys.itinerary.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.itinerary.lists(), filters] as const,
    details: () => [...apiKeys.itinerary.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.itinerary.details(), id] as const,
  },
  worksheet: {
    all: () => [...apiKeys.all, 'worksheet'] as const,
    lists: () => [...apiKeys.worksheet.all, 'list'] as const,
    list: (filters?: any) => [...apiKeys.worksheet.lists(), filters] as const,
    details: () => [...apiKeys.worksheet.all, 'detail'] as const,
    detail: (id: string | number) => [...apiKeys.worksheet.details(), id] as const,
  },
};

// ============================================
// Type Helpers
// ============================================
type ErrorType = {
  message: string;
  status?: number;
};

// ============================================
// Generated Hooks
// ============================================

/**
 * POST /BioBlend/CalculateBioBlendOptions
 * 
 */
export function usePostcalculatebioblendoptions(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/BioBlend/CalculateBioBlendOptions' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bioblend?.all ? apiKeys.bioblend.all() : ['api', 'BioBlend'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Bookmark/GetUserBookmarks
 * 
 */
export function useGetgetuserbookmarks(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.bookmark?.list ? apiKeys.bookmark.list(params) : ['api', '/Bookmark/GetUserBookmarks', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Bookmark/GetUserBookmarks' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Bookmark
 * 
 */
export function usePostbookmark(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Bookmark' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Bookmark/{id}
 * 
 */
export function useDeletebookmark(
  options?: UseMutationOptions<any, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Bookmark/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Coa
 * 
 */
export function usePostcoa(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Coa' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Coa/{coaId}
 * 
 */
export function useGetcoa(
  { coaId }: { coaId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.coa?.detail ? apiKeys.coa.detail(coaId) : ['api', '/Coa/{coaId}', { coaId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Coa/{coaId}' as any, {
        params: { path: { coaId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Coa/{coaId}
 * 
 */
export function usePutcoa(
  options?: UseMutationOptions<any, ErrorType, { coaId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ coaId, body }) => {
      const { data, error } = await apiClient.PUT('/Coa/{coaId}' as any, {
        params: { path: { coaId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Coa/{coaId}
 * 
 */
export function useDeletecoa(
  options?: UseMutationOptions<any, ErrorType, { coaId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ coaId }) => {
      const { data, error } = await apiClient.DELETE('/Coa/{coaId}' as any, {
        params: { path: { coaId } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Coa/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Coa/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Distance/Calculate
 * 
 */
export function usePostcalculate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Distance/Calculate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.distance?.all ? apiKeys.distance.all() : ['api', 'Distance'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /api/Email/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/api/Email/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /api/Email/{id}
 * 
 */
export function useGetemail(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(id) : ['api', '/api/Email/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /api/Email/Sedna/{messageId}
 * 
 */
export function useGetsedna(
  { messageId }: { messageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(messageId) : ['api', '/api/Email/Sedna/{messageId}', { messageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/Sedna/{messageId}' as any, {
        params: { path: { messageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Estimates/Seed
 * 
 */
export function usePostseed(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Seed' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Estimates/{estimateId}
 * 
 */
export function useGetestimates(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}' as any, {
        params: { path: { estimateId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Estimates/{estimateId}/Versions
 * 
 */
export function useGetversions(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Versions', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Versions' as any, {
        params: { path: { estimateId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate
 * 
 */
export function usePostcalculate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/NoRecalDistance
 * 
 */
export function usePostnorecaldistance(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/NoRecalDistance' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/Tco
 * 
 */
export function usePosttco(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/Tco/NoRecalDistance
 * 
 */
export function usePostnorecaldistance(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco/NoRecalDistance' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/ShortestRoute
 * 
 */
export function usePostshortestroute(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/ShortestRoute' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/OptimalRoute
 * 
 */
export function usePostoptimalroute(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalRoute' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/OptimalSpeed
 * 
 */
export function usePostoptimalspeed(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/OptimalSpeed/Tce
 * 
 */
export function usePosttce(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Tce' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/OptimalSpeed/Profit
 * 
 */
export function usePostprofit(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Profit' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/FromDailyPL
 * 
 */
export function usePostfromdailypl(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromDailyPL' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/FromTce
 * 
 */
export function usePostfromtce(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTce' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/FromTotalPL
 * 
 */
export function usePostfromtotalpl(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTotalPL' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate/FromVessel
 * 
 */
export function usePostfromvessel(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromVessel' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Create
 * 
 */
export function usePostcreate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Create' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Duplicate
 * 
 */
export function usePostduplicate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Duplicate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/Create/Tco
 * 
 */
export function usePosttco(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/Create/Tco' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Estimates/{estimateId}/Tco
 * 
 */
export function useGettco(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Tco', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Tco' as any, {
        params: { path: { estimateId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Estimates/GetConsumption
 * 
 */
export function useGetgetconsumption(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.list ? apiKeys.estimates.list(params) : ['api', '/Estimates/GetConsumption', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/GetConsumption' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Estimates/ItineraryRoute
 * 
 */
export function usePostitineraryroute(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/ItineraryRoute' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Estimates/itinerary/{itineraryId}/SyncActivities
 * 
 */
export function usePostsyncactivities(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Estimates/itinerary/{itineraryId}/SyncActivities' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Estimates/{estimateId}/CreateVoyageValidation
 * 
 */
export function usePutcreatevoyagevalidation(
  options?: UseMutationOptions<any, ErrorType, { estimateId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/{estimateId}/CreateVoyageValidation' as any, {
        params: { path: { estimateId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Estimates/OverwriteById/{estimateId}
 * 
 */
export function usePutoverwritebyid(
  options?: UseMutationOptions<any, ErrorType, { estimateId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/OverwriteById/{estimateId}' as any, {
        params: { path: { estimateId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /EstimateShipments/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/EstimateShipments/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimateshipments?.all ? apiKeys.estimateshipments.all() : ['api', 'EstimateShipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /History/{entityType}/{entityId}
 * 
 */
export function usePosthistory(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/History/{entityType}/{entityId}' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.history?.all ? apiKeys.history.all() : ['api', 'History'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /IteneraryActivity/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/IteneraryActivity/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /IteneraryActivity/{itemId}/undo-vessel-status/{statusType}
 * 
 */
export function usePutundovesselstatus(
  options?: UseMutationOptions<any, ErrorType, { itemId: string | number, statusType: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itemId, statusType, body }) => {
      const { data, error } = await apiClient.PUT('/IteneraryActivity/{itemId}/undo-vessel-status/{statusType}' as any, {
        params: { path: { itemId, statusType } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /api/OrderRequest
 * 
 */
export function usePostorderrequest(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /api/OrderRequest/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /api/OrderRequest/{requestId}
 * 
 */
export function useGetorderrequest(
  { requestId }: { requestId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(requestId) : ['api', '/api/OrderRequest/{requestId}', { requestId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/OrderRequest/{requestId}' as any, {
        params: { path: { requestId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /OverwriteShipment/OverwriteFromEstimateShipment
 * 
 */
export function usePostoverwritefromestimateshipment(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/OverwriteShipment/OverwriteFromEstimateShipment' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.overwriteshipment?.all ? apiKeys.overwriteshipment.all() : ['api', 'OverwriteShipment'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /PL/SearchPLs
 * 
 */
export function usePostsearchpls(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/PL/SearchPLs' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /PL/Caculate
 * 
 */
export function usePostcaculate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/PL/Caculate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /PL/GetPLWithoutCalculate
 * 
 */
export function useGetgetplwithoutcalculate(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetPLWithoutCalculate', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetPLWithoutCalculate' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /PL/GetProfitAndLossItems
 * 
 */
export function useGetgetprofitandlossitems(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetProfitAndLossItems', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetProfitAndLossItems' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /PL/{voyageId}/pl/pdf
 * 
 */
export function useGetpdf(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.detail ? apiKeys.pl.detail(voyageId) : ['api', '/PL/{voyageId}/pl/pdf', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/{voyageId}/pl/pdf' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Quotation/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Quotation/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Quotation/{quotationId}
 * 
 */
export function useGetquotation(
  { quotationId }: { quotationId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(quotationId) : ['api', '/Quotation/{quotationId}', { quotationId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/{quotationId}' as any, {
        params: { path: { quotationId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Quotation/{quotationId}
 * 
 */
export function usePutquotation(
  options?: UseMutationOptions<any, ErrorType, { quotationId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ quotationId, body }) => {
      const { data, error } = await apiClient.PUT('/Quotation/{quotationId}' as any, {
        params: { path: { quotationId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Quotation/EstimateShipment/{estimateShipmentId}
 * 
 */
export function useGetestimateshipment(
  { estimateShipmentId }: { estimateShipmentId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(estimateShipmentId) : ['api', '/Quotation/EstimateShipment/{estimateShipmentId}', { estimateShipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/EstimateShipment/{estimateShipmentId}' as any, {
        params: { path: { estimateShipmentId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Quotation/Create
 * 
 */
export function usePostcreate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Quotation/Create' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Quotation/UpdateQuotationToEstimateShipment
 * 
 */
export function usePutupdatequotationtoestimateshipment(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.PUT('/Quotation/UpdateQuotationToEstimateShipment' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Routing
 * 
 */
export function usePostrouting(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Routing' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.routing?.all ? apiKeys.routing.all() : ['api', 'Routing'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Shipments
 * 
 */
export function usePostshipments(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Shipments' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Shipments/{shipmentId}
 * 
 */
export function useGetshipments(
  { shipmentId }: { shipmentId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.detail ? apiKeys.shipments.detail(shipmentId) : ['api', '/Shipments/{shipmentId}', { shipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/{shipmentId}' as any, {
        params: { path: { shipmentId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}
 * 
 */
export function usePutshipments(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}' as any, {
        params: { path: { shipmentId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Shipments/{shipmentId}
 * 
 */
export function useDeleteshipments(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId }) => {
      const { data, error } = await apiClient.DELETE('/Shipments/{shipmentId}' as any, {
        params: { path: { shipmentId } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Shipments/requestId
 * 
 */
export function useGetrequestid(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/requestId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/requestId' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Shipments/emailId
 * 
 */
export function useGetemailid(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/emailId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/emailId' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Shipments/SearchOld
 * 
 */
export function usePostsearchold(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Shipments/SearchOld' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Shipments/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Shipments/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Shipments/{shipmentId}/Restrictions/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/Restrictions/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}/ConfirmValidation
 * 
 */
export function usePutconfirmvalidation(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/ConfirmValidation' as any, {
        params: { path: { shipmentId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}/Confirmation
 * 
 */
export function usePutconfirmation(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Confirmation' as any, {
        params: { path: { shipmentId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}/Completion
 * 
 */
export function usePutcompletion(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Completion' as any, {
        params: { path: { shipmentId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}/StatusCorrection
 * 
 */
export function usePutstatuscorrection(
  options?: UseMutationOptions<any, ErrorType, { shipmentId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/StatusCorrection' as any, {
        params: { path: { shipmentId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Shipments/{shipmentId}/SendReportEmail
 * 
 */
export function usePostsendreportemail(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/SendReportEmail' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /StatusEngine/{entityType}/ApplyStatusTransition
 * 
 */
export function usePostapplystatustransition(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/StatusEngine/{entityType}/ApplyStatusTransition' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.statusengine?.all ? apiKeys.statusengine.all() : ['api', 'StatusEngine'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tci
 * 
 */
export function usePosttci(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Tci' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tci/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Tci/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Tci/{tciId}
 * 
 */
export function useGettci(
  { tciId }: { tciId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.tci?.detail ? apiKeys.tci.detail(tciId) : ['api', '/Tci/{tciId}', { tciId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tci/{tciId}' as any, {
        params: { path: { tciId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Tci/{tciId}
 * 
 */
export function usePuttci(
  options?: UseMutationOptions<any, ErrorType, { tciId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tciId, body }) => {
      const { data, error } = await apiClient.PUT('/Tci/{tciId}' as any, {
        params: { path: { tciId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tco
 * 
 */
export function usePosttco(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Tco' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tco/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Tco/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Tco/{tcoId}
 * 
 */
export function useGettco(
  { tcoId }: { tcoId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.tco?.detail ? apiKeys.tco.detail(tcoId) : ['api', '/Tco/{tcoId}', { tcoId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tco/{tcoId}' as any, {
        params: { path: { tcoId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}
 * 
 */
export function usePuttco(
  options?: UseMutationOptions<any, ErrorType, { tcoId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}' as any, {
        params: { path: { tcoId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/ConfirmValidation
 * 
 */
export function usePutconfirmvalidation(
  options?: UseMutationOptions<any, ErrorType, { tcoId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/ConfirmValidation' as any, {
        params: { path: { tcoId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/Confirmation
 * 
 */
export function usePutconfirmation(
  options?: UseMutationOptions<any, ErrorType, { tcoId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Confirmation' as any, {
        params: { path: { tcoId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/Completion
 * 
 */
export function usePutcompletion(
  options?: UseMutationOptions<any, ErrorType, { tcoId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Completion' as any, {
        params: { path: { tcoId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /TimeCharterClaim/BelongToVoyage/{voyageId}
 * 
 */
export function useGetbelongtovoyage(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.timecharterclaim?.detail ? apiKeys.timecharterclaim.detail(voyageId) : ['api', '/TimeCharterClaim/BelongToVoyage/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/TimeCharterClaim/BelongToVoyage/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /TimeCharterClaim/BelongToVoyage/{voyageId}
 * 
 */
export function usePutbelongtovoyage(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, body }) => {
      const { data, error } = await apiClient.PUT('/TimeCharterClaim/BelongToVoyage/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.timecharterclaim?.all ? apiKeys.timecharterclaim.all() : ['api', 'TimeCharterClaim'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}
 * 
 */
export function useGetestimatepriceforbunkerplitem(
  { plItemId }: { plItemId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.timecharterclaim?.detail ? apiKeys.timecharterclaim.detail(plItemId) : ['api', '/TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}', { plItemId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}' as any, {
        params: { path: { plItemId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /VesselReport/search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/VesselReport/search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /VesselReport/{id}
 * 
 */
export function useGetvesselreport(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(id) : ['api', '/VesselReport/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/{id}
 * 
 */
export function usePutvesselreport(
  options?: UseMutationOptions<any, ErrorType, { id: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}' as any, {
        params: { path: { id } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /VesselReport
 * 
 */
export function usePostvesselreport(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/VesselReport' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/{id}/approve
 * 
 */
export function usePutapprove(
  options?: UseMutationOptions<any, ErrorType, { id: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approve' as any, {
        params: { path: { id } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/{id}/approveWithoutRecalculateVoyage
 * 
 */
export function usePutapprovewithoutrecalculatevoyage(
  options?: UseMutationOptions<any, ErrorType, { id: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approveWithoutRecalculateVoyage' as any, {
        params: { path: { id } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/process-all
 * 
 */
export function usePutprocessall(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.PUT('/VesselReport/process-all' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/draft-process
 * 
 */
export function usePutdraftprocess(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.PUT('/VesselReport/draft-process' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/{id}/process
 * 
 */
export function usePutprocess(
  options?: UseMutationOptions<any, ErrorType, { id: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/process' as any, {
        params: { path: { id } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /VesselReport/ImportWfosVesselReportByVoyageIdV2
 * 
 */
export function usePostimportwfosvesselreportbyvoyageidv2(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/VesselReport/ImportWfosVesselReportByVoyageIdV2' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}
 * 
 */
export function useGetsyncwfosvesselreportbyvoyageid(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(voyageId) : ['api', '/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /VesselReport/timezone
 * 
 */
export function useGettimezone(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.list ? apiKeys.vesselreport.list(params) : ['api', '/VesselReport/timezone', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/timezone' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Voyage
 * 
 */
export function usePostvoyage(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage
 * 
 */
export function usePutvoyage(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.PUT('/Voyage' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 * 
 */
export function usePutvesselid(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}' as any, {
        params: { path: { voyageId, nextVoyageId, vesselId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 * 
 */
export function usePutvesselid(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}' as any, {
        params: { path: { voyageId, nextVoyageId, vesselId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}
 * 
 */
export function useGetvoyage(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{voyageId}
 * 
 */
export function useDeletevoyage(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/PLItems/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/PLItems/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/minimal
 * 
 */
export function useGetminimal(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/minimal', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/minimal' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/CompareOverView/{voyageId}
 * 
 */
export function useGetcompareoverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/CompareOverView/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/CompareOverView/{voyageId}' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ConsecutivesUpdate
 * 
 */
export function usePutconsecutivesupdate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.PUT('/Voyage/ConsecutivesUpdate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Calculate
 * 
 */
export function usePostcalculate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Calculate/NoRecalDistance
 * 
 */
export function usePostnorecaldistance(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate/NoRecalDistance' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/itinerary/{id}
 * 
 */
export function useGetitinerary(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(id) : ['api', '/Voyage/itinerary/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/EstimateLinks
 * 
 */
export function useGetestimatelinks(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/EstimateLinks', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/EstimateLinks' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/EstimateLinks/{estimateId}
 * 
 */
export function usePostestimatelinks(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/EstimateLinks/{estimateId}' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary
 * 
 */
export function usePutmarkasprimary(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, estimateId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary' as any, {
        params: { path: { voyageId, estimateId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/draft-estimate
 * 
 */
export function useGetdraftestimate(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/draft-estimate', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/draft-estimate' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/itineraries
 * 
 */
export function useGetitineraries(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/itineraries/{itineraryId}
 * 
 */
export function useGetitineraries(
  { voyageId, itineraryId }: { voyageId: string | number, itineraryId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries/{itineraryId}', { voyageId, itineraryId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries/{itineraryId}' as any, {
        params: { path: { voyageId, itineraryId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /itinerary/{itineraryId}/SyncToDaDesk
 * 
 */
export function usePutsynctodadesk(
  options?: UseMutationOptions<any, ErrorType, { itineraryId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itineraryId, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/SyncToDaDesk' as any, {
        params: { path: { itineraryId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.itinerary?.all ? apiKeys.itinerary.all() : ['api', 'itinerary'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}
 * 
 */
export function usePutunsyncfromdadesk(
  options?: UseMutationOptions<any, ErrorType, { itineraryId: string | number, interfaceUniqueReference: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itineraryId, interfaceUniqueReference, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}' as any, {
        params: { path: { itineraryId, interfaceUniqueReference } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.itinerary?.all ? apiKeys.itinerary.all() : ['api', 'itinerary'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/SyncActivities
 * 
 */
export function usePostsyncactivities(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/SyncActivities' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/ApplyDefault
 * 
 */
export function usePostapplydefault(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/ApplyDefault' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/receivalEvents
 * 
 */
export function usePostreceivalevents(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/receivalEvents' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/BunkerLots
 * 
 */
export function usePostbunkerlots(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/BunkerLots' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/ProfitAndLosses
 * 
 */
export function useGetprofitandlosses(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ProfitAndLosses', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ProfitAndLosses' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/CurrentBunkerLots
 * 
 */
export function usePostcurrentbunkerlots(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/CurrentBunkerLots' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/bunker-overview
 * 
 */
export function useGetbunkeroverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/bunker-overview', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/bunker-overview' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetbunkerorderdetail(
  { bunkerOderId }: { bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerOderId) : ['api', '/Voyage/bunker-order-detail/{bunkerOderId}', { bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-order-detail/{bunkerOderId}' as any, {
        params: { path: { bunkerOderId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail
 * 
 */
export function usePostsendemail(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order
 * 
 */
export function usePostbunkerorder(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order/calculate-costs
 * 
 */
export function usePostcalculatecosts(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/calculate-costs' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/bunker-lot-detail/{bunkerLotId}
 * 
 */
export function useGetbunkerlotdetail(
  { bunkerLotId }: { bunkerLotId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerLotId) : ['api', '/Voyage/bunker-lot-detail/{bunkerLotId}', { bunkerLotId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-lot-detail/{bunkerLotId}' as any, {
        params: { path: { bunkerLotId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetbunkerorderdetail(
  { itineraryId, bunkerOderId }: { itineraryId: string | number, bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(itineraryId) : ['api', '/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}', { itineraryId, bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}' as any, {
        params: { path: { itineraryId, bunkerOderId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/bunker-order/{id}
 * 
 */
export function useDeletebunkerorder(
  options?: UseMutationOptions<any, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/bunker-order/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order/approve-invoices
 * 
 */
export function usePostapproveinvoices(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/approve-invoices' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/ShipmentRelationships
 * 
 */
export function useGetshipmentrelationships(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ShipmentRelationships', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ShipmentRelationships' as any, {
        params: { path: { voyageId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /Voyage/GetSuggestedVoyageNumber/{vesselId}
 * 
 */
export function useGetgetsuggestedvoyagenumber(
  { vesselId }: { vesselId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(vesselId) : ['api', '/Voyage/GetSuggestedVoyageNumber/{vesselId}', { vesselId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/GetSuggestedVoyageNumber/{vesselId}' as any, {
        params: { path: { vesselId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{id}/clean-reported-data
 * 
 */
export function useDeletecleanreporteddata(
  options?: UseMutationOptions<any, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{id}/clean-reported-data' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/remarks/search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks/search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function useGetremarks(
  { voyageId, remarkId }: { voyageId: string | number, remarkId: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/remarks/{remarkId}', { voyageId, remarkId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/remarks/{remarkId}' as any, {
        params: { path: { voyageId, remarkId } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function usePutremarks(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, remarkId: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, remarkId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/remarks/{remarkId}' as any, {
        params: { path: { voyageId, remarkId } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function useDeleteremarks(
  options?: UseMutationOptions<any, ErrorType, { voyageId: string | number, remarkId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, remarkId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}/remarks/{remarkId}' as any, {
        params: { path: { voyageId, remarkId } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/remarks
 * 
 */
export function usePostremarks(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/Search
 * 
 */
export function usePostsearch(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Search' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /WorkSheet/{id}/GetAllWorksheetEstimates
 * 
 */
export function useGetgetallworksheetestimates(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}/GetAllWorksheetEstimates', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}/GetAllWorksheetEstimates' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * GET /WorkSheet/{id}
 * 
 */
export function useGetworksheet(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}' as any, {
        params: { path: { id } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}

/**
 * PUT /WorkSheet/{id}
 * 
 */
export function usePutworksheet(
  options?: UseMutationOptions<any, ErrorType, { id: string | number, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/WorkSheet/{id}' as any, {
        params: { path: { id } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/GetWorksheetsByEstimateId
 * 
 */
export function usePostgetworksheetsbyestimateid(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/GetWorksheetsByEstimateId' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/{id}/CreateWorksheetEstimates
 * 
 */
export function usePostcreateworksheetestimates(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{id}/CreateWorksheetEstimates' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/Create
 * 
 */
export function usePostcreate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Create' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/{worksheetId}/AddEstimate
 * 
 */
export function usePostaddestimate(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{worksheetId}/AddEstimate' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/ValidateWorkSheetName
 * 
 */
export function usePostvalidateworksheetname(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('/WorkSheet/ValidateWorkSheetName' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

// Export the client for direct usage if needed
export { apiClient };
