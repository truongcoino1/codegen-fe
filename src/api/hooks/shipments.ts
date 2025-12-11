/**
 * Shipments Controller Hooks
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
import type * as Types from '../types/shipments';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Shipments
 * 
 */
export function usePostshipments(
  options?: UseMutationOptions<Types.PostshipmentsResponse, ErrorType, Types.PostshipmentsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostshipmentsResponse, ErrorType, Types.PostshipmentsBody>({
    mutationFn: async (body: Types.PostshipmentsBody) => {
      const { data, error } = await apiClient.POST('/Shipments', { body });
      if (error) throw error;
      return data as Types.PostshipmentsResponse;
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
  options?: Omit<UseQueryOptions<Types.GetshipmentsResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetshipmentsResponse>({
    queryKey: apiKeys.shipments?.detail ? apiKeys.shipments.detail(shipmentId) : ['api', '/Shipments/{shipmentId}', { shipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
      });
      if (error) throw error;
      return data as Types.GetshipmentsResponse;
    },
    ...options,
  });
}

/**
 * PUT /Shipments/{shipmentId}
 * 
 */
export function usePutshipments(
  options?: UseMutationOptions<Types.PutshipmentsResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutshipmentsResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsBody }>({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutshipmentsResponse;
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
  options?: UseMutationOptions<Types.DeleteshipmentsResponse, ErrorType, { shipmentId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeleteshipmentsResponse, ErrorType, { shipmentId: string | number }>({
    mutationFn: async ({ shipmentId }) => {
      const { data, error } = await apiClient.DELETE('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
      });
      if (error) throw error;
      return data as Types.DeleteshipmentsResponse;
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
export function useGetshipmentsrequestid(
  params?: Types.GetshipmentsrequestidParams,
  options?: Omit<UseQueryOptions<Types.GetshipmentsrequestidResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetshipmentsrequestidResponse>({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/requestId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/requestId', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetshipmentsrequestidResponse;
    },
    ...options,
  });
}

/**
 * GET /Shipments/emailId
 * 
 */
export function useGetshipmentsemailid(
  params?: Types.GetshipmentsemailidParams,
  options?: Omit<UseQueryOptions<Types.GetshipmentsemailidResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetshipmentsemailidResponse>({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/emailId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/emailId', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetshipmentsemailidResponse;
    },
    ...options,
  });
}

/**
 * POST /Shipments/SearchOld
 * 
 */
export function usePostshipmentssearchold(
  options?: UseMutationOptions<Types.PostshipmentssearcholdResponse, ErrorType, Types.PostshipmentssearcholdBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostshipmentssearcholdResponse, ErrorType, Types.PostshipmentssearcholdBody>({
    mutationFn: async (body: Types.PostshipmentssearcholdBody) => {
      const { data, error } = await apiClient.POST('/Shipments/SearchOld', { body });
      if (error) throw error;
      return data as Types.PostshipmentssearcholdResponse;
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
export function usePostshipmentssearch(
  options?: UseMutationOptions<Types.PostshipmentssearchResponse, ErrorType, Types.PostshipmentssearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostshipmentssearchResponse, ErrorType, Types.PostshipmentssearchBody>({
    mutationFn: async (body: Types.PostshipmentssearchBody) => {
      const { data, error } = await apiClient.POST('/Shipments/Search', { body });
      if (error) throw error;
      return data as Types.PostshipmentssearchResponse;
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
export function usePostshipmentsrestrictionssearch(
  options?: UseMutationOptions<Types.PostshipmentsrestrictionssearchResponse, ErrorType, Types.PostshipmentsrestrictionssearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostshipmentsrestrictionssearchResponse, ErrorType, Types.PostshipmentsrestrictionssearchBody>({
    mutationFn: async (body: Types.PostshipmentsrestrictionssearchBody) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/Restrictions/Search', { body });
      if (error) throw error;
      return data as Types.PostshipmentsrestrictionssearchResponse;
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
export function usePutshipmentsconfirmvalidation(
  options?: UseMutationOptions<Types.PutshipmentsconfirmvalidationResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsconfirmvalidationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutshipmentsconfirmvalidationResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsconfirmvalidationBody }>({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/ConfirmValidation', {
        params: { path: { shipmentId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutshipmentsconfirmvalidationResponse;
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
export function usePutshipmentsconfirmation(
  options?: UseMutationOptions<Types.PutshipmentsconfirmationResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsconfirmationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutshipmentsconfirmationResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsconfirmationBody }>({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Confirmation', {
        params: { path: { shipmentId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutshipmentsconfirmationResponse;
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
export function usePutshipmentscompletion(
  options?: UseMutationOptions<Types.PutshipmentscompletionResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentscompletionBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutshipmentscompletionResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentscompletionBody }>({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Completion', {
        params: { path: { shipmentId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutshipmentscompletionResponse;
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
export function usePutshipmentsstatuscorrection(
  options?: UseMutationOptions<Types.PutshipmentsstatuscorrectionResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsstatuscorrectionBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutshipmentsstatuscorrectionResponse, ErrorType, { shipmentId: string | number, body: Types.PutshipmentsstatuscorrectionBody }>({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/StatusCorrection', {
        params: { path: { shipmentId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutshipmentsstatuscorrectionResponse;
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
export function usePostshipmentssendreportemail(
  options?: UseMutationOptions<Types.PostshipmentssendreportemailResponse, ErrorType, Types.PostshipmentssendreportemailBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostshipmentssendreportemailResponse, ErrorType, Types.PostshipmentssendreportemailBody>({
    mutationFn: async (body: Types.PostshipmentssendreportemailBody) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/SendReportEmail', { body });
      if (error) throw error;
      return data as Types.PostshipmentssendreportemailResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
