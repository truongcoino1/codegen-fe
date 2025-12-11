/**
 * Estimates Controller Hooks
 * Auto-generated React Query hooks
 */

import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import { apiKeys } from '../query-keys';
import type * as Types from '../types/estimates';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Estimates/Seed
 * 
 */
export function usePostestimatesseed(
  options?: UseMutationOptions<Types.PostestimatesseedResponse, ErrorType, Types.PostestimatesseedBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatesseedResponse, ErrorType, Types.PostestimatesseedBody>({
    mutationFn: async (body: Types.PostestimatesseedBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Seed', { body });
      if (error) throw error;
      return data as Types.PostestimatesseedResponse;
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
export function usePostestimatessearch(
  options?: UseMutationOptions<Types.PostestimatessearchResponse, ErrorType, Types.PostestimatessearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatessearchResponse, ErrorType, Types.PostestimatessearchBody>({
    mutationFn: async (body: Types.PostestimatessearchBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Search', { body });
      if (error) throw error;
      return data as Types.PostestimatessearchResponse;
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
  options?: Omit<UseQueryOptions<Types.GetestimatesResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetestimatesResponse>({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data as Types.GetestimatesResponse;
    },
    ...options,
  });
}

/**
 * GET /Estimates/{estimateId}/Versions
 * 
 */
export function useGetestimatesversions(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<Types.GetestimatesversionsResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetestimatesversionsResponse>({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Versions', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Versions', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data as Types.GetestimatesversionsResponse;
    },
    ...options,
  });
}

/**
 * POST /Estimates/Calculate
 * 
 */
export function usePostestimatescalculate(
  options?: UseMutationOptions<Types.PostestimatescalculateResponse, ErrorType, Types.PostestimatescalculateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateResponse, ErrorType, Types.PostestimatescalculateBody>({
    mutationFn: async (body: Types.PostestimatescalculateBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateResponse;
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
export function usePostestimatescalculatenorecaldistance(
  options?: UseMutationOptions<Types.PostestimatescalculatenorecaldistanceResponse, ErrorType, Types.PostestimatescalculatenorecaldistanceBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatenorecaldistanceResponse, ErrorType, Types.PostestimatescalculatenorecaldistanceBody>({
    mutationFn: async (body: Types.PostestimatescalculatenorecaldistanceBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/NoRecalDistance', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatenorecaldistanceResponse;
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
export function usePostestimatescalculatetco(
  options?: UseMutationOptions<Types.PostestimatescalculatetcoResponse, ErrorType, Types.PostestimatescalculatetcoBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatetcoResponse, ErrorType, Types.PostestimatescalculatetcoBody>({
    mutationFn: async (body: Types.PostestimatescalculatetcoBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatetcoResponse;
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
export function usePostestimatescalculatetconorecaldistance(
  options?: UseMutationOptions<Types.PostestimatescalculatetconorecaldistanceResponse, ErrorType, Types.PostestimatescalculatetconorecaldistanceBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatetconorecaldistanceResponse, ErrorType, Types.PostestimatescalculatetconorecaldistanceBody>({
    mutationFn: async (body: Types.PostestimatescalculatetconorecaldistanceBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco/NoRecalDistance', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatetconorecaldistanceResponse;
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
export function usePostestimatescalculateshortestroute(
  options?: UseMutationOptions<Types.PostestimatescalculateshortestrouteResponse, ErrorType, Types.PostestimatescalculateshortestrouteBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateshortestrouteResponse, ErrorType, Types.PostestimatescalculateshortestrouteBody>({
    mutationFn: async (body: Types.PostestimatescalculateshortestrouteBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/ShortestRoute', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateshortestrouteResponse;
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
export function usePostestimatescalculateoptimalroute(
  options?: UseMutationOptions<Types.PostestimatescalculateoptimalrouteResponse, ErrorType, Types.PostestimatescalculateoptimalrouteBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateoptimalrouteResponse, ErrorType, Types.PostestimatescalculateoptimalrouteBody>({
    mutationFn: async (body: Types.PostestimatescalculateoptimalrouteBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalRoute', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateoptimalrouteResponse;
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
export function usePostestimatescalculateoptimalspeed(
  options?: UseMutationOptions<Types.PostestimatescalculateoptimalspeedResponse, ErrorType, Types.PostestimatescalculateoptimalspeedBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateoptimalspeedResponse, ErrorType, Types.PostestimatescalculateoptimalspeedBody>({
    mutationFn: async (body: Types.PostestimatescalculateoptimalspeedBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateoptimalspeedResponse;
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
export function usePostestimatescalculateoptimalspeedtce(
  options?: UseMutationOptions<Types.PostestimatescalculateoptimalspeedtceResponse, ErrorType, Types.PostestimatescalculateoptimalspeedtceBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateoptimalspeedtceResponse, ErrorType, Types.PostestimatescalculateoptimalspeedtceBody>({
    mutationFn: async (body: Types.PostestimatescalculateoptimalspeedtceBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Tce', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateoptimalspeedtceResponse;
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
export function usePostestimatescalculateoptimalspeedprofit(
  options?: UseMutationOptions<Types.PostestimatescalculateoptimalspeedprofitResponse, ErrorType, Types.PostestimatescalculateoptimalspeedprofitBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculateoptimalspeedprofitResponse, ErrorType, Types.PostestimatescalculateoptimalspeedprofitBody>({
    mutationFn: async (body: Types.PostestimatescalculateoptimalspeedprofitBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Profit', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculateoptimalspeedprofitResponse;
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
export function usePostestimatescalculatefromdailypl(
  options?: UseMutationOptions<Types.PostestimatescalculatefromdailyplResponse, ErrorType, Types.PostestimatescalculatefromdailyplBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatefromdailyplResponse, ErrorType, Types.PostestimatescalculatefromdailyplBody>({
    mutationFn: async (body: Types.PostestimatescalculatefromdailyplBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromDailyPL', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatefromdailyplResponse;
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
export function usePostestimatescalculatefromtce(
  options?: UseMutationOptions<Types.PostestimatescalculatefromtceResponse, ErrorType, Types.PostestimatescalculatefromtceBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatefromtceResponse, ErrorType, Types.PostestimatescalculatefromtceBody>({
    mutationFn: async (body: Types.PostestimatescalculatefromtceBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTce', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatefromtceResponse;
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
export function usePostestimatescalculatefromtotalpl(
  options?: UseMutationOptions<Types.PostestimatescalculatefromtotalplResponse, ErrorType, Types.PostestimatescalculatefromtotalplBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatefromtotalplResponse, ErrorType, Types.PostestimatescalculatefromtotalplBody>({
    mutationFn: async (body: Types.PostestimatescalculatefromtotalplBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTotalPL', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatefromtotalplResponse;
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
export function usePostestimatescalculatefromvessel(
  options?: UseMutationOptions<Types.PostestimatescalculatefromvesselResponse, ErrorType, Types.PostestimatescalculatefromvesselBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescalculatefromvesselResponse, ErrorType, Types.PostestimatescalculatefromvesselBody>({
    mutationFn: async (body: Types.PostestimatescalculatefromvesselBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromVessel', { body });
      if (error) throw error;
      return data as Types.PostestimatescalculatefromvesselResponse;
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
export function usePostestimatescreate(
  options?: UseMutationOptions<Types.PostestimatescreateResponse, ErrorType, Types.PostestimatescreateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescreateResponse, ErrorType, Types.PostestimatescreateBody>({
    mutationFn: async (body: Types.PostestimatescreateBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Create', { body });
      if (error) throw error;
      return data as Types.PostestimatescreateResponse;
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
export function usePostestimatesduplicate(
  options?: UseMutationOptions<Types.PostestimatesduplicateResponse, ErrorType, Types.PostestimatesduplicateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatesduplicateResponse, ErrorType, Types.PostestimatesduplicateBody>({
    mutationFn: async (body: Types.PostestimatesduplicateBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Duplicate', { body });
      if (error) throw error;
      return data as Types.PostestimatesduplicateResponse;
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
export function usePostestimatescreatetco(
  options?: UseMutationOptions<Types.PostestimatescreatetcoResponse, ErrorType, Types.PostestimatescreatetcoBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatescreatetcoResponse, ErrorType, Types.PostestimatescreatetcoBody>({
    mutationFn: async (body: Types.PostestimatescreatetcoBody) => {
      const { data, error } = await apiClient.POST('/Estimates/Create/Tco', { body });
      if (error) throw error;
      return data as Types.PostestimatescreatetcoResponse;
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
export function useGetestimatestco(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<Types.GetestimatestcoResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetestimatestcoResponse>({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Tco', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Tco', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data as Types.GetestimatestcoResponse;
    },
    ...options,
  });
}

/**
 * GET /Estimates/GetConsumption
 * 
 */
export function useGetestimatesgetconsumption(
  params?: Types.GetestimatesgetconsumptionParams,
  options?: Omit<UseQueryOptions<Types.GetestimatesgetconsumptionResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetestimatesgetconsumptionResponse>({
    queryKey: apiKeys.estimates?.list ? apiKeys.estimates.list(params) : ['api', '/Estimates/GetConsumption', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/GetConsumption', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetestimatesgetconsumptionResponse;
    },
    ...options,
  });
}

/**
 * POST /Estimates/ItineraryRoute
 * 
 */
export function usePostestimatesitineraryroute(
  options?: UseMutationOptions<Types.PostestimatesitineraryrouteResponse, ErrorType, Types.PostestimatesitineraryrouteBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatesitineraryrouteResponse, ErrorType, Types.PostestimatesitineraryrouteBody>({
    mutationFn: async (body: Types.PostestimatesitineraryrouteBody) => {
      const { data, error } = await apiClient.POST('/Estimates/ItineraryRoute', { body });
      if (error) throw error;
      return data as Types.PostestimatesitineraryrouteResponse;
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
export function usePostestimatesitinerarysyncactivities(
  options?: UseMutationOptions<Types.PostestimatesitinerarysyncactivitiesResponse, ErrorType, Types.PostestimatesitinerarysyncactivitiesBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimatesitinerarysyncactivitiesResponse, ErrorType, Types.PostestimatesitinerarysyncactivitiesBody>({
    mutationFn: async (body: Types.PostestimatesitinerarysyncactivitiesBody) => {
      const { data, error } = await apiClient.POST('/Estimates/itinerary/{itineraryId}/SyncActivities', { body });
      if (error) throw error;
      return data as Types.PostestimatesitinerarysyncactivitiesResponse;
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
export function usePutestimatescreatevoyagevalidation(
  options?: UseMutationOptions<Types.PutestimatescreatevoyagevalidationResponse, ErrorType, { estimateId: string | number, body: Types.PutestimatescreatevoyagevalidationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutestimatescreatevoyagevalidationResponse, ErrorType, { estimateId: string | number, body: Types.PutestimatescreatevoyagevalidationBody }>({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/{estimateId}/CreateVoyageValidation', {
        params: { path: { estimateId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutestimatescreatevoyagevalidationResponse;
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
export function usePutestimatesoverwritebyid(
  options?: UseMutationOptions<Types.PutestimatesoverwritebyidResponse, ErrorType, { estimateId: string | number, body: Types.PutestimatesoverwritebyidBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutestimatesoverwritebyidResponse, ErrorType, { estimateId: string | number, body: Types.PutestimatesoverwritebyidBody }>({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/OverwriteById/{estimateId}', {
        params: { path: { estimateId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutestimatesoverwritebyidResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
