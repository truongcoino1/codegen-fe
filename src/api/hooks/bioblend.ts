/**
 * Bioblend Controller Hooks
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
import type * as Types from '../types/bioblend';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /BioBlend/CalculateBioBlendOptions
 * 
 */
export function usePostbioblendcalculatebioblendoptions(
  options?: UseMutationOptions<Types.BlendedResultApiResponse, ErrorType, Types.BioBlendOptionDataStruct>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BioBlendOptionDataStruct) => {
      const { data, error } = await apiClient.POST('/BioBlend/CalculateBioBlendOptions', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bioblend?.all ? apiKeys.bioblend.all() : ['api', 'BioBlend'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BlendedResultApiResponse, ErrorType, Types.BioBlendOptionDataStruct>>;
}
