/**
 * Tci Controller Hooks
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
import type * as Types from '../types/tci';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Tci
 * 
 */
export function usePosttci(
  options?: UseMutationOptions<Types.PosttciResponse, ErrorType, Types.PosttciBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PosttciResponse, ErrorType, Types.PosttciBody>({
    mutationFn: async (body: Types.PosttciBody) => {
      const { data, error } = await apiClient.POST('/Tci', { body });
      if (error) throw error;
      return data as Types.PosttciResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tci/Search
 * 
 */
export function usePosttcisearch(
  options?: UseMutationOptions<Types.PosttcisearchResponse, ErrorType, Types.PosttcisearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PosttcisearchResponse, ErrorType, Types.PosttcisearchBody>({
    mutationFn: async (body: Types.PosttcisearchBody) => {
      const { data, error } = await apiClient.POST('/Tci/Search', { body });
      if (error) throw error;
      return data as Types.PosttcisearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Tci/{tciId}
 * 
 */
export function useGettci(
  { tciId }: { tciId: string | number },
  options?: Omit<UseQueryOptions<Types.GettciResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GettciResponse>({
    queryKey: apiKeys.tci?.detail ? apiKeys.tci.detail(tciId) : ['api', '/Tci/{tciId}', { tciId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tci/{tciId}', {
        params: { path: { tciId } },
      });
      if (error) throw error;
      return data as Types.GettciResponse;
    },
    ...options,
  });
}

/**
 * PUT /Tci/{tciId}
 * 
 */
export function usePuttci(
  options?: UseMutationOptions<Types.PuttciResponse, ErrorType, { tciId: string | number, body: Types.PuttciBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PuttciResponse, ErrorType, { tciId: string | number, body: Types.PuttciBody }>({
    mutationFn: async ({ tciId, body }) => {
      const { data, error } = await apiClient.PUT('/Tci/{tciId}', {
        params: { path: { tciId } },
        body,
      });
      if (error) throw error;
      return data as Types.PuttciResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
