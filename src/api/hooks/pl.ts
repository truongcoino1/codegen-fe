/**
 * Pl Controller Hooks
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
import type * as Types from '../types/pl';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /PL/SearchPLs
 * 
 */
export function usePostplsearchpls(
  options?: UseMutationOptions<Types.PLReducedDtoPagedResultApiResponse, ErrorType, Types.PLSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.PLSearchDto) => {
      const { data, error } = await apiClient.POST('/PL/SearchPLs', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.PLReducedDtoPagedResultApiResponse, ErrorType, Types.PLSearchDto>>;
}

/**
 * POST /PL/Caculate
 * 
 */
export function usePostplcaculate(
  options?: UseMutationOptions<Types.EstimateProfitAndLostDtoApiResponse, ErrorType, Types.EstimateCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.EstimateCrudDto) => {
      const { data, error } = await apiClient.POST('/PL/Caculate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.EstimateProfitAndLostDtoApiResponse, ErrorType, Types.EstimateCrudDto>>;
}

/**
 * GET /PL/GetPLWithoutCalculate
 * 
 */
export function useGetplgetplwithoutcalculate(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.EstimateProfitAndLostDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetPLWithoutCalculate', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetPLWithoutCalculate', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EstimateProfitAndLostDtoApiResponse, ErrorType>>;
}

/**
 * GET /PL/GetProfitAndLossItems
 * 
 */
export function useGetplgetprofitandlossitems(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.ProfitAndLossItemDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetProfitAndLossItems', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetProfitAndLossItems', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ProfitAndLossItemDtoListApiResponse, ErrorType>>;
}

/**
 * GET /PL/{voyageId}/pl/pdf
 * 
 */
export function useGetplplpdf(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.unknown, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.pl?.detail ? apiKeys.pl.detail(voyageId) : ['api', '/PL/{voyageId}/pl/pdf', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/{voyageId}/pl/pdf', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.unknown, ErrorType>>;
}
