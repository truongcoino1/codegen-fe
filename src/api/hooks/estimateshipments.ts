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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.EstimateShipmentDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/EstimateShipments/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.estimateshipments?.all ? apiKeys.estimateshipments.all() : ['api', 'EstimateShipments'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateShipmentDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}
