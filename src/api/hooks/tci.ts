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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.TciDtoApiResponse, ErrorType, Types.TciCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.TciCreateDto) => {
      const { data, error } = await apiClient.POST('/Tci', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.TciDtoApiResponse, ErrorType, Types.TciCreateDto>>;
}

/**
 * POST /Tci/Search
 * 
 */
export function usePosttcisearch(
  options?: UseMutationOptions<Types.TciReducedDtoPagedResultApiResponse, ErrorType, Types.TciSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.TciSearchDto) => {
      const { data, error } = await apiClient.POST('/Tci/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.TciReducedDtoPagedResultApiResponse, ErrorType, Types.TciSearchDto>>;
}

/**
 * GET /Tci/{tciId}
 * 
 */
export function useGettci(
  { tciId }: { tciId: string | number },
  options?: Omit<UseQueryOptions<Types.TciDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.tci?.detail ? apiKeys.tci.detail(tciId) : ['api', '/Tci/{tciId}', { tciId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tci/{tciId}', {
        params: { path: { tciId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.TciDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Tci/{tciId}
 * 
 */
export function usePuttci(
  options?: UseMutationOptions<Types.TciDtoApiResponse, ErrorType, { tciId: string | number, body: Types.TciUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tciId, body }) => {
      const { data, error } = await apiClient.PUT('/Tci/{tciId}', {
        params: { path: { tciId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tci?.all ? apiKeys.tci.all() : ['api', 'Tci'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
