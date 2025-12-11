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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostcoaResponse, ErrorType, Types.PostcoaBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostcoaResponse, ErrorType, Types.PostcoaBody>({
    mutationFn: async (body: Types.PostcoaBody) => {
      const { data, error } = await apiClient.POST('/Coa', { body });
      if (error) throw error;
      return data as Types.PostcoaResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Coa/{coaId}
 * 
 */
export function useGetcoa(
  { coaId }: { coaId: string | number },
  options?: Omit<UseQueryOptions<Types.GetcoaResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetcoaResponse>({
    queryKey: apiKeys.coa?.detail ? apiKeys.coa.detail(coaId) : ['api', '/Coa/{coaId}', { coaId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Coa/{coaId}', {
        params: { path: { coaId } },
      });
      if (error) throw error;
      return data as Types.GetcoaResponse;
    },
    ...options,
  });
}

/**
 * PUT /Coa/{coaId}
 * 
 */
export function usePutcoa(
  options?: UseMutationOptions<Types.PutcoaResponse, ErrorType, { coaId: string | number, body: Types.PutcoaBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutcoaResponse, ErrorType, { coaId: string | number, body: Types.PutcoaBody }>({
    mutationFn: async ({ coaId, body }) => {
      const { data, error } = await apiClient.PUT('/Coa/{coaId}', {
        params: { path: { coaId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutcoaResponse;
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
  options?: UseMutationOptions<Types.DeletecoaResponse, ErrorType, { coaId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletecoaResponse, ErrorType, { coaId: string | number }>({
    mutationFn: async ({ coaId }) => {
      const { data, error } = await apiClient.DELETE('/Coa/{coaId}', {
        params: { path: { coaId } },
      });
      if (error) throw error;
      return data as Types.DeletecoaResponse;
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
  options?: UseMutationOptions<Types.PostcoasearchResponse, ErrorType, Types.PostcoasearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostcoasearchResponse, ErrorType, Types.PostcoasearchBody>({
    mutationFn: async (body: Types.PostcoasearchBody) => {
      const { data, error } = await apiClient.POST('/Coa/Search', { body });
      if (error) throw error;
      return data as Types.PostcoasearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.coa?.all ? apiKeys.coa.all() : ['api', 'Coa'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
