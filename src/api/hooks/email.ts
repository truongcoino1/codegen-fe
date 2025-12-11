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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostapiemailsearchResponse, ErrorType, Types.PostapiemailsearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostapiemailsearchResponse, ErrorType, Types.PostapiemailsearchBody>({
    mutationFn: async (body: Types.PostapiemailsearchBody) => {
      const { data, error } = await apiClient.POST('/api/Email/Search', { body });
      if (error) throw error;
      return data as Types.PostapiemailsearchResponse;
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
export function useGetapiemail(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.GetapiemailResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetapiemailResponse>({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(id) : ['api', '/api/Email/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.GetapiemailResponse;
    },
    ...options,
  });
}

/**
 * GET /api/Email/Sedna/{messageId}
 * 
 */
export function useGetapiemailsedna(
  { messageId }: { messageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetapiemailsednaResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetapiemailsednaResponse>({
    queryKey: apiKeys.api?.detail ? apiKeys.api.detail(messageId) : ['api', '/api/Email/Sedna/{messageId}', { messageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/api/Email/Sedna/{messageId}', {
        params: { path: { messageId } },
      });
      if (error) throw error;
      return data as Types.GetapiemailsednaResponse;
    },
    ...options,
  });
}
