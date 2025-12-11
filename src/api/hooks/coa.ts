/**
 * Coa Controller Hooks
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
import type * as Types from '../types/coa';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Coa
 * 
 */
export function usePostcoa(
  options?: UseMutationOptions<Types.CoaDtoApiResponse, ErrorType, Types.CoaCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.CoaCreateDto) => {
      const { data, error } = await apiClient.POST('/Coa', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.CoaDtoApiResponse, ErrorType, Types.CoaCreateDto>>;
}

/**
 * GET /Coa/{coaId}
 * 
 */
export function useGetcoa(
  { coaId }: { coaId: string | number },
  options?: Omit<UseQueryOptions<Types.CoaDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.coa?.detail ? apiKeys.coa.detail(coaId) : ['api', '/Coa/{coaId}', { coaId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Coa/{coaId}', {
        params: { path: { coaId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.CoaDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Coa/{coaId}
 * 
 */
export function usePutcoa(
  options?: UseMutationOptions<Types.CoaDtoApiResponse, ErrorType, { coaId: string | number, body: Types.CoaUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ coaId, body }) => {
      const { data, error } = await apiClient.PUT('/Coa/{coaId}', {
        params: { path: { coaId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Coa/{coaId}
 * 
 */
export function useDeletecoa(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { coaId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ coaId }) => {
      const { data, error } = await apiClient.DELETE('/Coa/{coaId}', {
        params: { path: { coaId } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Coa/Search
 * 
 */
export function usePostcoasearch(
  options?: UseMutationOptions<Types.CoaDtoPagedResultApiResponse, ErrorType, Types.CoaSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.CoaSearchDto) => {
      const { data, error } = await apiClient.POST('/Coa/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.CoaDtoPagedResultApiResponse, ErrorType, Types.CoaSearchDto>>;
}
