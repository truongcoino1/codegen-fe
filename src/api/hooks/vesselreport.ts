/**
 * Vesselreport Controller Hooks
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
import type * as Types from '../types/vesselreport';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /VesselReport/search
 * 
 */
export function usePostvesselreportsearch(
  options?: UseMutationOptions<Types.VesselReportReducedDtoPagedResult, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/VesselReport/search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VesselReportReducedDtoPagedResult, ErrorType, Types.BaseSearch>>;
}

/**
 * GET /VesselReport/{id}
 * 
 */
export function useGetvesselreport(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.VesselReportCrudDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(id) : ['api', '/VesselReport/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VesselReportCrudDto, ErrorType>>;
}

/**
 * PUT /VesselReport/{id}
 * 
 */
export function usePutvesselreport(
  options?: UseMutationOptions<Types.VesselReportCrudDto, ErrorType, { id: string | number, body: Types.VesselReportCrudDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}', {
        params: { path: { id } },
        body,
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
  options?: UseMutationOptions<Types.VesselReportCrudDto, ErrorType, Types.VesselReportCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VesselReportCrudDto) => {
      const { data, error } = await apiClient.POST('/VesselReport', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VesselReportCrudDto, ErrorType, Types.VesselReportCrudDto>>;
}

/**
 * PUT /VesselReport/{id}/approve
 * 
 */
export function usePutvesselreportapprove(
  options?: UseMutationOptions<Types.unknown, ErrorType, { id: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approve', {
        params: { path: { id } },
        body,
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
export function usePutvesselreportapprovewithoutrecalculatevoyage(
  options?: UseMutationOptions<Types.unknown, ErrorType, { id: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approveWithoutRecalculateVoyage', {
        params: { path: { id } },
        body,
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
export function usePutvesselreportprocessall(
  options?: UseMutationOptions<Types.VesselReportCrudDto, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.PUT('/VesselReport/process-all', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VesselReportCrudDto, ErrorType, Types.BaseSearch>>;
}

/**
 * PUT /VesselReport/draft-process
 * 
 */
export function usePutvesselreportdraftprocess(
  options?: UseMutationOptions<Types.VesselReportCrudDto, ErrorType, Types.VesselReportCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VesselReportCrudDto) => {
      const { data, error } = await apiClient.PUT('/VesselReport/draft-process', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VesselReportCrudDto, ErrorType, Types.VesselReportCrudDto>>;
}

/**
 * PUT /VesselReport/{id}/process
 * 
 */
export function usePutvesselreportprocess(
  options?: UseMutationOptions<Types.VesselReportCrudDto, ErrorType, { id: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/process', {
        params: { path: { id } },
        body,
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
export function usePostvesselreportimportwfosvesselreportbyvoyageidv2(
  options?: UseMutationOptions<Types.unknown, ErrorType, Types.ImportWfosVesselReportDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ImportWfosVesselReportDto) => {
      const { data, error } = await apiClient.POST('/VesselReport/ImportWfosVesselReportByVoyageIdV2', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.vesselreport?.all ? apiKeys.vesselreport.all() : ['api', 'VesselReport'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.unknown, ErrorType, Types.ImportWfosVesselReportDto>>;
}

/**
 * GET /VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}
 * 
 */
export function useGetvesselreportsyncwfosvesselreportbyvoyageid(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VesselReportCrudDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(voyageId) : ['api', '/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VesselReportCrudDto, ErrorType>>;
}

/**
 * GET /VesselReport/timezone
 * 
 */
export function useGetvesselreporttimezone(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.TimeZoneResponseDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.vesselreport?.list ? apiKeys.vesselreport.list(params) : ['api', '/VesselReport/timezone', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/timezone', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.TimeZoneResponseDto, ErrorType>>;
}
