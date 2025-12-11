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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.RequestCrudDtoApiResponse, ErrorType, Types.RequestCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.RequestCrudDto) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.RequestCrudDtoApiResponse, ErrorType, Types.RequestCrudDto>>;
}

/**
 * POST /api/OrderRequest/Search
 * 
 */
export function usePostapiorderrequestsearch(
  options?: UseMutationOptions<Types.RequestReducedDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/api/OrderRequest/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.RequestReducedDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}

/**
 * GET /api/OrderRequest/{requestId}
 * 
 */
export function useGetapiorderrequest(
  { requestId }: { requestId: string | number },
  options?: Omit<UseQueryOptions<Types.RequestCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(requestId) : ['api', '/api/OrderRequest/{requestId}', { requestId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/OrderRequest/{requestId}', {
        params: { path: { requestId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.RequestCrudDtoApiResponse, ErrorType>>;
}
