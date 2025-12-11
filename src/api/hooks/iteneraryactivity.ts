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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostiteneraryactivitysearchResponse, ErrorType, Types.PostiteneraryactivitysearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostiteneraryactivitysearchResponse, ErrorType, Types.PostiteneraryactivitysearchBody>({
    mutationFn: async (body: Types.PostiteneraryactivitysearchBody) => {
      const { data, error } = await apiClient.POST('/IteneraryActivity/Search', { body });
      if (error) throw error;
      return data as Types.PostiteneraryactivitysearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /IteneraryActivity/{itemId}/undo-vessel-status/{statusType}
 * 
 */
export function usePutiteneraryactivityundovesselstatus(
  options?: UseMutationOptions<Types.PutiteneraryactivityundovesselstatusResponse, ErrorType, { itemId: string | number, statusType: string | number, body: Types.PutiteneraryactivityundovesselstatusBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutiteneraryactivityundovesselstatusResponse, ErrorType, { itemId: string | number, statusType: string | number, body: Types.PutiteneraryactivityundovesselstatusBody }>({
    mutationFn: async ({ itemId, statusType, body }) => {
      const { data, error } = await apiClient.PUT('/IteneraryActivity/{itemId}/undo-vessel-status/{statusType}', {
        params: { path: { itemId, statusType } },
        body,
      });
      if (error) throw error;
      return data as Types.PutiteneraryactivityundovesselstatusResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.iteneraryactivity?.all ? apiKeys.iteneraryactivity.all() : ['api', 'IteneraryActivity'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
