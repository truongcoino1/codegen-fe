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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostbioblendcalculatebioblendoptionsResponse, ErrorType, Types.PostbioblendcalculatebioblendoptionsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostbioblendcalculatebioblendoptionsResponse, ErrorType, Types.PostbioblendcalculatebioblendoptionsBody>({
    mutationFn: async (body: Types.PostbioblendcalculatebioblendoptionsBody) => {
      const { data, error } = await apiClient.POST('/BioBlend/CalculateBioBlendOptions', { body });
      if (error) throw error;
      return data as Types.PostbioblendcalculatebioblendoptionsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bioblend?.all ? apiKeys.bioblend.all() : ['api', 'BioBlend'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
