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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostvesselreportsearchResponse, ErrorType, Types.PostvesselreportsearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvesselreportsearchResponse, ErrorType, Types.PostvesselreportsearchBody>({
    mutationFn: async (body: Types.PostvesselreportsearchBody) => {
      const { data, error } = await apiClient.POST('/VesselReport/search', { body });
      if (error) throw error;
      return data as Types.PostvesselreportsearchResponse;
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
  options?: Omit<UseQueryOptions<Types.GetvesselreportResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvesselreportResponse>({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(id) : ['api', '/VesselReport/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.GetvesselreportResponse;
    },
    ...options,
  });
}

/**
 * PUT /VesselReport/{id}
 * 
 */
export function usePutvesselreport(
  options?: UseMutationOptions<Types.PutvesselreportResponse, ErrorType, { id: string | number, body: Types.PutvesselreportBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportResponse, ErrorType, { id: string | number, body: Types.PutvesselreportBody }>({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvesselreportResponse;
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
  options?: UseMutationOptions<Types.PostvesselreportResponse, ErrorType, Types.PostvesselreportBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvesselreportResponse, ErrorType, Types.PostvesselreportBody>({
    mutationFn: async (body: Types.PostvesselreportBody) => {
      const { data, error } = await apiClient.POST('/VesselReport', { body });
      if (error) throw error;
      return data as Types.PostvesselreportResponse;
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
export function usePutvesselreportapprove(
  options?: UseMutationOptions<Types.PutvesselreportapproveResponse, ErrorType, { id: string | number, body: Types.PutvesselreportapproveBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportapproveResponse, ErrorType, { id: string | number, body: Types.PutvesselreportapproveBody }>({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approve', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvesselreportapproveResponse;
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
  options?: UseMutationOptions<Types.PutvesselreportapprovewithoutrecalculatevoyageResponse, ErrorType, { id: string | number, body: Types.PutvesselreportapprovewithoutrecalculatevoyageBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportapprovewithoutrecalculatevoyageResponse, ErrorType, { id: string | number, body: Types.PutvesselreportapprovewithoutrecalculatevoyageBody }>({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/approveWithoutRecalculateVoyage', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvesselreportapprovewithoutrecalculatevoyageResponse;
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
  options?: UseMutationOptions<Types.PutvesselreportprocessallResponse, ErrorType, Types.PutvesselreportprocessallBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportprocessallResponse, ErrorType, Types.PutvesselreportprocessallBody>({
    mutationFn: async (body: Types.PutvesselreportprocessallBody) => {
      const { data, error } = await apiClient.PUT('/VesselReport/process-all', { body });
      if (error) throw error;
      return data as Types.PutvesselreportprocessallResponse;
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
export function usePutvesselreportdraftprocess(
  options?: UseMutationOptions<Types.PutvesselreportdraftprocessResponse, ErrorType, Types.PutvesselreportdraftprocessBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportdraftprocessResponse, ErrorType, Types.PutvesselreportdraftprocessBody>({
    mutationFn: async (body: Types.PutvesselreportdraftprocessBody) => {
      const { data, error } = await apiClient.PUT('/VesselReport/draft-process', { body });
      if (error) throw error;
      return data as Types.PutvesselreportdraftprocessResponse;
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
export function usePutvesselreportprocess(
  options?: UseMutationOptions<Types.PutvesselreportprocessResponse, ErrorType, { id: string | number, body: Types.PutvesselreportprocessBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvesselreportprocessResponse, ErrorType, { id: string | number, body: Types.PutvesselreportprocessBody }>({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/VesselReport/{id}/process', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvesselreportprocessResponse;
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
  options?: UseMutationOptions<Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Response, ErrorType, Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Body>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Response, ErrorType, Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Body>({
    mutationFn: async (body: Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Body) => {
      const { data, error } = await apiClient.POST('/VesselReport/ImportWfosVesselReportByVoyageIdV2', { body });
      if (error) throw error;
      return data as Types.Postvesselreportimportwfosvesselreportbyvoyageidv2Response;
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
export function useGetvesselreportsyncwfosvesselreportbyvoyageid(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvesselreportsyncwfosvesselreportbyvoyageidResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvesselreportsyncwfosvesselreportbyvoyageidResponse>({
    queryKey: apiKeys.vesselreport?.detail ? apiKeys.vesselreport.detail(voyageId) : ['api', '/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvesselreportsyncwfosvesselreportbyvoyageidResponse;
    },
    ...options,
  });
}

/**
 * GET /VesselReport/timezone
 * 
 */
export function useGetvesselreporttimezone(
  params?: Types.GetvesselreporttimezoneParams,
  options?: Omit<UseQueryOptions<Types.GetvesselreporttimezoneResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvesselreporttimezoneResponse>({
    queryKey: apiKeys.vesselreport?.list ? apiKeys.vesselreport.list(params) : ['api', '/VesselReport/timezone', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/VesselReport/timezone', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetvesselreporttimezoneResponse;
    },
    ...options,
  });
}
