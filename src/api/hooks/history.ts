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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.ChangeLogDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/History/{entityType}/{entityId}', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.history?.all ? apiKeys.history.all() : ['api', 'History'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ChangeLogDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}
