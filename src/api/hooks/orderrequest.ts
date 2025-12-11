/**
 * Orderrequest Controller Hooks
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
import type * as Types from '../types/orderrequest';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /api/OrderRequest
 * 
 */
export function usePostapiorderrequest(
  options?: UseMutationOptions<Types.PostapiorderrequestResponse, ErrorType, Types.PostapiorderrequestBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostapiorderrequestResponse, ErrorType, Types.PostapiorderrequestBody>({
    mutationFn: async (body: Types.PostapiorderrequestBody) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest', { body });
      if (error) throw error;
      return data as Types.PostapiorderrequestResponse;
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
export function usePostapiorderrequestsearch(
  options?: UseMutationOptions<Types.PostapiorderrequestsearchResponse, ErrorType, Types.PostapiorderrequestsearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostapiorderrequestsearchResponse, ErrorType, Types.PostapiorderrequestsearchBody>({
    mutationFn: async (body: Types.PostapiorderrequestsearchBody) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest/Search', { body });
      if (error) throw error;
      return data as Types.PostapiorderrequestsearchResponse;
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
export function useGetapiorderrequest(
  { requestId }: { requestId: string | number },
  options?: Omit<UseQueryOptions<Types.GetapiorderrequestResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetapiorderrequestResponse>({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(requestId) : ['api', '/api/OrderRequest/{requestId}', { requestId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/OrderRequest/{requestId}', {
        params: { path: { requestId } },
      });
      if (error) throw error;
      return data as Types.GetapiorderrequestResponse;
    },
    ...options,
  });
}
