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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostplsearchplsResponse, ErrorType, Types.PostplsearchplsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostplsearchplsResponse, ErrorType, Types.PostplsearchplsBody>({
    mutationFn: async (body: Types.PostplsearchplsBody) => {
      const { data, error } = await apiClient.POST('/PL/SearchPLs', { body });
      if (error) throw error;
      return data as Types.PostplsearchplsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /PL/Caculate
 * 
 */
export function usePostplcaculate(
  options?: UseMutationOptions<Types.PostplcaculateResponse, ErrorType, Types.PostplcaculateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostplcaculateResponse, ErrorType, Types.PostplcaculateBody>({
    mutationFn: async (body: Types.PostplcaculateBody) => {
      const { data, error } = await apiClient.POST('/PL/Caculate', { body });
      if (error) throw error;
      return data as Types.PostplcaculateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.pl?.all ? apiKeys.pl.all() : ['api', 'PL'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /PL/GetPLWithoutCalculate
 * 
 */
export function useGetplgetplwithoutcalculate(
  params?: Types.GetplgetplwithoutcalculateParams,
  options?: Omit<UseQueryOptions<Types.GetplgetplwithoutcalculateResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetplgetplwithoutcalculateResponse>({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetPLWithoutCalculate', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetPLWithoutCalculate', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetplgetplwithoutcalculateResponse;
    },
    ...options,
  });
}

/**
 * GET /PL/GetProfitAndLossItems
 * 
 */
export function useGetplgetprofitandlossitems(
  params?: Types.GetplgetprofitandlossitemsParams,
  options?: Omit<UseQueryOptions<Types.GetplgetprofitandlossitemsResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetplgetprofitandlossitemsResponse>({
    queryKey: apiKeys.pl?.list ? apiKeys.pl.list(params) : ['api', '/PL/GetProfitAndLossItems', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/GetProfitAndLossItems', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetplgetprofitandlossitemsResponse;
    },
    ...options,
  });
}

/**
 * GET /PL/{voyageId}/pl/pdf
 * 
 */
export function useGetplplpdf(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetplplpdfResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetplplpdfResponse>({
    queryKey: apiKeys.pl?.detail ? apiKeys.pl.detail(voyageId) : ['api', '/PL/{voyageId}/pl/pdf', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/PL/{voyageId}/pl/pdf', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetplplpdfResponse;
    },
    ...options,
  });
}
