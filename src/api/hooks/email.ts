/**
 * Email Controller Hooks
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
import type * as Types from '../types/email';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /api/Email/Search
 * 
 */
export function usePostapiemailsearch(
  options?: UseMutationOptions<Types.EmailReducedDtoPagedResultApiResponse, ErrorType, Types.EmailSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EmailSearchDto) => {
      const { data, error } = await apiClient.POST('/api/Email/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.api?.all ? apiKeys.api.all() : ['api', 'api'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EmailReducedDtoPagedResultApiResponse, ErrorType, Types.EmailSearchDto>>;
}

/**
 * GET /api/Email/{id}
 * 
 */
export function useGetapiemail(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.EmailDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(id) : ['api', '/api/Email/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EmailDtoApiResponse, ErrorType>>;
}

/**
 * GET /api/Email/Sedna/{messageId}
 * 
 */
export function useGetapiemailsedna(
  { messageId }: { messageId: string | number },
  options?: Omit<UseQueryOptions<Types.EmailDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(messageId) : ['api', '/api/Email/Sedna/{messageId}', { messageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/Sedna/{messageId}', {
        params: { path: { messageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EmailDtoApiResponse, ErrorType>>;
}
