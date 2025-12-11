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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PosttcoResponse, ErrorType, Types.PosttcoBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PosttcoResponse, ErrorType, Types.PosttcoBody>({
    mutationFn: async (body: Types.PosttcoBody) => {
      const { data, error } = await apiClient.POST('/Tco', { body });
      if (error) throw error;
      return data as Types.PosttcoResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Tco/Search
 * 
 */
export function usePosttcosearch(
  options?: UseMutationOptions<Types.PosttcosearchResponse, ErrorType, Types.PosttcosearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PosttcosearchResponse, ErrorType, Types.PosttcosearchBody>({
    mutationFn: async (body: Types.PosttcosearchBody) => {
      const { data, error } = await apiClient.POST('/Tco/Search', { body });
      if (error) throw error;
      return data as Types.PosttcosearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Tco/{tcoId}
 * 
 */
export function useGettco(
  { tcoId }: { tcoId: string | number },
  options?: Omit<UseQueryOptions<Types.GettcoResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GettcoResponse>({
    queryKey: apiKeys.tco?.detail ? apiKeys.tco.detail(tcoId) : ['api', '/Tco/{tcoId}', { tcoId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Tco/{tcoId}', {
        params: { path: { tcoId } },
      });
      if (error) throw error;
      return data as Types.GettcoResponse;
    },
    ...options,
  });
}

/**
 * PUT /Tco/{tcoId}
 * 
 */
export function usePuttco(
  options?: UseMutationOptions<Types.PuttcoResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PuttcoResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoBody }>({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data as Types.PuttcoResponse;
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
  options?: UseMutationOptions<Types.PuttcoconfirmvalidationResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoconfirmvalidationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PuttcoconfirmvalidationResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoconfirmvalidationBody }>({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/ConfirmValidation', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data as Types.PuttcoconfirmvalidationResponse;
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
  options?: UseMutationOptions<Types.PuttcoconfirmationResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoconfirmationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PuttcoconfirmationResponse, ErrorType, { tcoId: string | number, body: Types.PuttcoconfirmationBody }>({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Confirmation', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data as Types.PuttcoconfirmationResponse;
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
  options?: UseMutationOptions<Types.PuttcocompletionResponse, ErrorType, { tcoId: string | number, body: Types.PuttcocompletionBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PuttcocompletionResponse, ErrorType, { tcoId: string | number, body: Types.PuttcocompletionBody }>({
    mutationFn: async ({ tcoId, body }) => {
      const { data, error } = await apiClient.PUT('/Tco/{tcoId}/Completion', {
        params: { path: { tcoId } },
        body,
      });
      if (error) throw error;
      return data as Types.PuttcocompletionResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.tco?.all ? apiKeys.tco.all() : ['api', 'Tco'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
