/**
 * Iteneraryactivity Controller Hooks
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
import type * as Types from '../types/iteneraryactivity';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /IteneraryActivity/Search
 * 
 */
export function usePostiteneraryactivitysearch(
  options?: UseMutationOptions<Types.IteneraryActivityDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/IteneraryActivity/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.IteneraryActivityDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}

/**
 * PUT /IteneraryActivity/{itemId}/undo-vessel-status/{statusType}
 * 
 */
export function usePutiteneraryactivityundovesselstatus(
  options?: UseMutationOptions<Types.unknown, ErrorType, { itemId: string | number, statusType: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itemId, statusType, body }) => {
      const { data, error } = await apiClient.PUT('/IteneraryActivity/{itemId}/undo-vessel-status/{statusType}', {
        params: { path: { itemId, statusType } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
