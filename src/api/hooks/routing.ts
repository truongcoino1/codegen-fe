/**
 * Routing Controller Hooks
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
import type * as Types from '../types/routing';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Routing
 * 
 */
export function usePostrouting(
  options?: UseMutationOptions<Types.DataLoyRoutesDtoApiResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Routing', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.routing?.all ? apiKeys.routing.all() : ['api', 'Routing'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.DataLoyRoutesDtoApiResponse, ErrorType, Types.any>>;
}
