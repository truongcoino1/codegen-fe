/**
 * Tco Controller Hooks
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
import type * as Types from '../types/tco';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Tco
 * 
 */
export function usePosttco(
  options?: UseMutationOptions<Types.TcoDtoApiResponse, ErrorType, Types.TcoCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.TcoCreateDto) => {
      const { data, error } = await apiClient.POST('/Tco', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.TcoDtoApiResponse, ErrorType, Types.TcoCreateDto>>;
}

/**
 * POST /Tco/Search
 * 
 */
export function usePosttcosearch(
  options?: UseMutationOptions<Types.TcoReducedDtoPagedResultApiResponse, ErrorType, Types.TcoSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.TcoSearchDto) => {
      const { data, error } = await apiClient.POST('/Tco/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.TcoReducedDtoPagedResultApiResponse, ErrorType, Types.TcoSearchDto>>;
}

/**
 * GET /Tco/{tcoId}
 * 
 */
export function useGettco(
  { tcoId }: { tcoId: string | number },
  options?: Omit<UseQueryOptions<Types.TcoDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.tco?.detail ? apiKeys.tco.detail(tcoId) : ['api', '/Tco/{tcoId}', { tcoId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tco/{tcoId}', {
        params: { path: { tcoId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.TcoDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Tco/{tcoId}
 * 
 */
export function usePuttco(
  options?: UseMutationOptions<Types.TcoDtoApiResponse, ErrorType, { tcoId: string | number, body: Types.TcoUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/ConfirmValidation
 * 
 */
export function usePuttcoconfirmvalidation(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { tcoId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/ConfirmValidation', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/Confirmation
 * 
 */
export function usePuttcoconfirmation(
  options?: UseMutationOptions<Types.TcoDtoApiResponse, ErrorType, { tcoId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Confirmation', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}/Completion
 * 
 */
export function usePuttcocompletion(
  options?: UseMutationOptions<Types.TcoDtoApiResponse, ErrorType, { tcoId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Completion', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
