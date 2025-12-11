/**
 * Overwriteshipment Controller Hooks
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
import type * as Types from '../types/overwriteshipment';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /OverwriteShipment/OverwriteFromEstimateShipment
 * 
 */
export function usePostoverwriteshipmentoverwritefromestimateshipment(
  options?: UseMutationOptions<Types.PostoverwriteshipmentoverwritefromestimateshipmentResponse, ErrorType, Types.PostoverwriteshipmentoverwritefromestimateshipmentBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostoverwriteshipmentoverwritefromestimateshipmentResponse, ErrorType, Types.PostoverwriteshipmentoverwritefromestimateshipmentBody>({
    mutationFn: async (body: Types.PostoverwriteshipmentoverwritefromestimateshipmentBody) => {
      const { data, error } = await apiClient.POST('/OverwriteShipment/OverwriteFromEstimateShipment', { body });
      if (error) throw error;
      return data as Types.PostoverwriteshipmentoverwritefromestimateshipmentResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.overwriteshipment?.all ? apiKeys.overwriteshipment.all() : ['api', 'OverwriteShipment'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
