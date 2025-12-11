/**
 * Timecharterclaim Controller Hooks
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
import type * as Types from '../types/timecharterclaim';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * GET /TimeCharterClaim/BelongToVoyage/{voyageId}
 * 
 */
export function useGettimecharterclaimbelongtovoyage(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.TimeCharterClaimDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.timecharterclaim?.detail ? apiKeys.timecharterclaim.detail(voyageId) : ['api', '/TimeCharterClaim/BelongToVoyage/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/TimeCharterClaim/BelongToVoyage/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.TimeCharterClaimDtoListApiResponse, ErrorType>>;
}

/**
 * PUT /TimeCharterClaim/BelongToVoyage/{voyageId}
 * 
 */
export function usePuttimecharterclaimbelongtovoyage(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { voyageId: string | number, body: Types.TimeCharterClaimDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, body }) => {
      const { data, error } = await apiClient.PUT('/TimeCharterClaim/BelongToVoyage/{voyageId}', {
        params: { path: { voyageId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.timecharterclaim?.all ? apiKeys.timecharterclaim.all() : ['api', 'TimeCharterClaim'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}
 * 
 */
export function useGettimecharterclaimestimatepriceforbunkerplitem(
  { plItemId }: { plItemId: string | number },
  options?: Omit<UseQueryOptions<Types.DecimalApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.timecharterclaim?.detail ? apiKeys.timecharterclaim.detail(plItemId) : ['api', '/TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}', { plItemId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}', {
        params: { path: { plItemId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.DecimalApiResponse, ErrorType>>;
}
