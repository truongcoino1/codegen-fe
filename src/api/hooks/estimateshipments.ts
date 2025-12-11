/**
 * Estimateshipments Controller Hooks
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
import type * as Types from '../types/estimateshipments';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /EstimateShipments/Search
 * 
 */
export function usePostestimateshipmentssearch(
  options?: UseMutationOptions<Types.PostestimateshipmentssearchResponse, ErrorType, Types.PostestimateshipmentssearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostestimateshipmentssearchResponse, ErrorType, Types.PostestimateshipmentssearchBody>({
    mutationFn: async (body: Types.PostestimateshipmentssearchBody) => {
      const { data, error } = await apiClient.POST('/EstimateShipments/Search', { body });
      if (error) throw error;
      return data as Types.PostestimateshipmentssearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimateshipments?.all ? apiKeys.estimateshipments.all() : ['api', 'EstimateShipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
