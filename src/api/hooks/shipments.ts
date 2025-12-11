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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.ShipmentDtoApiResponse, ErrorType, Types.ShipmentCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ShipmentCreateDto) => {
      const { data, error } = await apiClient.POST('/Shipments', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ShipmentDtoApiResponse, ErrorType, Types.ShipmentCreateDto>>;
}

/**
 * GET /Shipments/{shipmentId}
 * 
 */
export function useGetshipments(
  { shipmentId }: { shipmentId: string | number },
  options?: Omit<UseQueryOptions<Types.ShipmentDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.detail ? apiKeys.shipments.detail(shipmentId) : ['api', '/Shipments/{shipmentId}', { shipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ShipmentDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Shipments/{shipmentId}
 * 
 */
export function usePutshipments(
  options?: UseMutationOptions<Types.ShipmentDtoApiResponse, ErrorType, { shipmentId: string | number, body: Types.ShipmentUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
        body,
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
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { shipmentId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId }) => {
      const { data, error } = await apiClient.DELETE('/Shipments/{shipmentId}', {
        params: { path: { shipmentId } },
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
export function useGetshipmentsrequestid(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.ShipmentDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/requestId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/requestId', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ShipmentDtoApiResponse, ErrorType>>;
}

/**
 * GET /Shipments/emailId
 * 
 */
export function useGetshipmentsemailid(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.ShipmentDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.shipments?.list ? apiKeys.shipments.list(params) : ['api', '/Shipments/emailId', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Shipments/emailId', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ShipmentDtoListApiResponse, ErrorType>>;
}

/**
 * POST /Shipments/SearchOld
 * 
 */
export function usePostshipmentssearchold(
  options?: UseMutationOptions<Types.ShipmentReducedDtoPagedResultApiResponse, ErrorType, Types.ShipmentSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ShipmentSearchDto) => {
      const { data, error } = await apiClient.POST('/Shipments/SearchOld', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ShipmentReducedDtoPagedResultApiResponse, ErrorType, Types.ShipmentSearchDto>>;
}

/**
 * POST /Shipments/Search
 * 
 */
export function usePostshipmentssearch(
  options?: UseMutationOptions<Types.ShipmentReducedDtoPagedResultApiResponse, ErrorType, Types.ShipmentSearchNewDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ShipmentSearchNewDto) => {
      const { data, error } = await apiClient.POST('/Shipments/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ShipmentReducedDtoPagedResultApiResponse, ErrorType, Types.ShipmentSearchNewDto>>;
}

/**
 * POST /Shipments/{shipmentId}/Restrictions/Search
 * 
 */
export function usePostshipmentsrestrictionssearch(
  options?: UseMutationOptions<Types.ShipmentRestrictionDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/Restrictions/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ShipmentRestrictionDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}

/**
 * PUT /Shipments/{shipmentId}/ConfirmValidation
 * 
 */
export function usePutshipmentsconfirmvalidation(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { shipmentId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/ConfirmValidation', {
        params: { path: { shipmentId } },
        body,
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
export function usePutshipmentsconfirmation(
  options?: UseMutationOptions<Types.ShipmentDtoApiResponse, ErrorType, { shipmentId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Confirmation', {
        params: { path: { shipmentId } },
        body,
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
export function usePutshipmentscompletion(
  options?: UseMutationOptions<Types.ShipmentDtoApiResponse, ErrorType, { shipmentId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/Completion', {
        params: { path: { shipmentId } },
        body,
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
export function usePutshipmentsstatuscorrection(
  options?: UseMutationOptions<Types.ShipmentDtoApiResponse, ErrorType, { shipmentId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ shipmentId, body }) => {
      const { data, error } = await apiClient.PUT('/Shipments/{shipmentId}/StatusCorrection', {
        params: { path: { shipmentId } },
        body,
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
export function usePostshipmentssendreportemail(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Shipments/{shipmentId}/SendReportEmail', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.shipments?.all ? apiKeys.shipments.all() : ['api', 'Shipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.any>>;
}
