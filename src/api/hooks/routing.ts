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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostroutingResponse, ErrorType, Types.PostroutingBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostroutingResponse, ErrorType, Types.PostroutingBody>({
    mutationFn: async (body: Types.PostroutingBody) => {
      const { data, error } = await apiClient.POST('/Routing', { body });
      if (error) throw error;
      return data as Types.PostroutingResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.routing?.all ? apiKeys.routing.all() : ['api', 'Routing'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
