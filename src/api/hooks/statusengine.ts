/**
 * Statusengine Controller Hooks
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
import type * as Types from '../types/statusengine';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /StatusEngine/{entityType}/ApplyStatusTransition
 * 
 */
export function usePoststatusengineapplystatustransition(
  options?: UseMutationOptions<Types.StatusChangeResponseVMApiResponse, ErrorType, Types.StatusChangeVM>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.StatusChangeVM) => {
      const { data, error } = await apiClient.POST('/StatusEngine/{entityType}/ApplyStatusTransition', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.statusengine?.all ? apiKeys.statusengine.all() : ['api', 'StatusEngine'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.StatusChangeResponseVMApiResponse, ErrorType, Types.StatusChangeVM>>;
}
