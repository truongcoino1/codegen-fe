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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostdistancecalculateResponse, ErrorType, Types.PostdistancecalculateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostdistancecalculateResponse, ErrorType, Types.PostdistancecalculateBody>({
    mutationFn: async (body: Types.PostdistancecalculateBody) => {
      const { data, error } = await apiClient.POST('/Distance/Calculate', { body });
      if (error) throw error;
      return data as Types.PostdistancecalculateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.distance?.all ? apiKeys.distance.all() : ['api', 'Distance'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
