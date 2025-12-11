/**
 * Distance Controller Hooks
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
import type * as Types from '../types/distance';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Distance/Calculate
 * 
 */
export function usePostdistancecalculate(
  options?: UseMutationOptions<Types.DistanceDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/Distance/Calculate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.distance?.all ? apiKeys.distance.all() : ['api', 'Distance'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.DistanceDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}
