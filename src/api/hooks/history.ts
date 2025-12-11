/**
 * History Controller Hooks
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
import type * as Types from '../types/history';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /History/{entityType}/{entityId}
 * 
 */
export function usePosthistory(
  options?: UseMutationOptions<Types.PosthistoryResponse, ErrorType, Types.PosthistoryBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PosthistoryResponse, ErrorType, Types.PosthistoryBody>({
    mutationFn: async (body: Types.PosthistoryBody) => {
      const { data, error } = await apiClient.POST('/History/{entityType}/{entityId}', { body });
      if (error) throw error;
      return data as Types.PosthistoryResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.history?.all ? apiKeys.history.all() : ['api', 'History'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
