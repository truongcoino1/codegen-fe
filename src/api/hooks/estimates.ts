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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Estimates/Seed', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.any>>;
}

/**
 * POST /Estimates/Search
 * 
 */
export function usePostestimatessearch(
  options?: UseMutationOptions<Types.EstimateReducedDtoPagedResultApiResponse, ErrorType, Types.EstimateSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateSearchDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateReducedDtoPagedResultApiResponse, ErrorType, Types.EstimateSearchDto>>;
}

/**
 * GET /Estimates/{estimateId}
 * 
 */
export function useGetestimates(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<Types.EstimateCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EstimateCrudDtoApiResponse, ErrorType>>;
}

/**
 * GET /Estimates/{estimateId}/Versions
 * 
 */
export function useGetestimatesversions(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<Types.EstimateVersionDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Versions', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Versions', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EstimateVersionDtoListApiResponse, ErrorType>>;
}

/**
 * POST /Estimates/Calculate
 * 
 */
export function usePostestimatescalculate(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/NoRecalDistance
 * 
 */
export function usePostestimatescalculatenorecaldistance(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/NoRecalDistance', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/Tco
 * 
 */
export function usePostestimatescalculatetco(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/Tco/NoRecalDistance
 * 
 */
export function usePostestimatescalculatetconorecaldistance(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/Tco/NoRecalDistance', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/ShortestRoute
 * 
 */
export function usePostestimatescalculateshortestroute(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/ShortestRoute', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/OptimalRoute
 * 
 */
export function usePostestimatescalculateoptimalroute(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalRoute', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/OptimalSpeed
 * 
 */
export function usePostestimatescalculateoptimalspeed(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/OptimalSpeed/Tce
 * 
 */
export function usePostestimatescalculateoptimalspeedtce(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Tce', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/OptimalSpeed/Profit
 * 
 */
export function usePostestimatescalculateoptimalspeedprofit(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/OptimalSpeed/Profit', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/FromDailyPL
 * 
 */
export function usePostestimatescalculatefromdailypl(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromDailyPL', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/FromTce
 * 
 */
export function usePostestimatescalculatefromtce(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTce', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/FromTotalPL
 * 
 */
export function usePostestimatescalculatefromtotalpl(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromTotalPL', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Calculate/FromVessel
 * 
 */
export function usePostestimatescalculatefromvessel(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Calculate/FromVessel', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Create
 * 
 */
export function usePostestimatescreate(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Create', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Duplicate
 * 
 */
export function usePostestimatesduplicate(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Duplicate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * POST /Estimates/Create/Tco
 * 
 */
export function usePostestimatescreatetco(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Estimates/Create/Tco', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateCrudDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * GET /Estimates/{estimateId}/Tco
 * 
 */
export function useGetestimatestco(
  { estimateId }: { estimateId: string | number },
  options?: Omit<UseQueryOptions<Types.EstimateCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.detail ? apiKeys.estimates.detail(estimateId) : ['api', '/Estimates/{estimateId}/Tco', { estimateId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/{estimateId}/Tco', {
        params: { path: { estimateId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EstimateCrudDtoApiResponse, ErrorType>>;
}

/**
 * GET /Estimates/GetConsumption
 * 
 */
export function useGetestimatesgetconsumption(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.ConsumptionRateDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.estimates?.list ? apiKeys.estimates.list(params) : ['api', '/Estimates/GetConsumption', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Estimates/GetConsumption', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ConsumptionRateDtoListApiResponse, ErrorType>>;
}

/**
 * POST /Estimates/ItineraryRoute
 * 
 */
export function usePostestimatesitineraryroute(
  options?: UseMutationOptions<Types.DataLoyRoutesDtoListApiResponse, ErrorType, Types.ItineraryRouteDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ItineraryRouteDto) => {
      const { data, error } = await apiClient.POST('/Estimates/ItineraryRoute', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.DataLoyRoutesDtoListApiResponse, ErrorType, Types.ItineraryRouteDto>>;
}

/**
 * POST /Estimates/itinerary/{itineraryId}/SyncActivities
 * 
 */
export function usePostestimatesitinerarysyncactivities(
  options?: UseMutationOptions<Types.IteneraryActivityDto, ErrorType, Types.IteneraryActivityDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.IteneraryActivityDto) => {
      const { data, error } = await apiClient.POST('/Estimates/itinerary/{itineraryId}/SyncActivities', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimates?.all ? apiKeys.estimates.all() : ['api', 'Estimates'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.IteneraryActivityDto, ErrorType, Types.IteneraryActivityDto>>;
}

/**
 * PUT /Estimates/{estimateId}/CreateVoyageValidation
 * 
 */
export function usePutestimatescreatevoyagevalidation(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { estimateId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/{estimateId}/CreateVoyageValidation', {
        params: { path: { estimateId } },
        body,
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
export function usePutestimatesoverwritebyid(
  options?: UseMutationOptions<Types.EstimateCrudDtoApiResponse, ErrorType, { estimateId: string | number, body: Types.EstimateCrudDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Estimates/OverwriteById/{estimateId}', {
        params: { path: { estimateId } },
        body,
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
