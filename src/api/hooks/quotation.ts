/**
 * Quotation Controller Hooks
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
import type * as Types from '../types/quotation';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Quotation/Search
 * 
 */
export function usePostquotationsearch(
  options?: UseMutationOptions<Types.QuotationReducedDtoPagedResultApiResponse, ErrorType, Types.QuotationSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.QuotationSearchDto) => {
      const { data, error } = await apiClient.POST('/Quotation/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.QuotationReducedDtoPagedResultApiResponse, ErrorType, Types.QuotationSearchDto>>;
}

/**
 * GET /Quotation/{quotationId}
 * 
 */
export function useGetquotation(
  { quotationId }: { quotationId: string | number },
  options?: Omit<UseQueryOptions<Types.QuotationDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(quotationId) : ['api', '/Quotation/{quotationId}', { quotationId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/{quotationId}', {
        params: { path: { quotationId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.QuotationDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Quotation/{quotationId}
 * 
 */
export function usePutquotation(
  options?: UseMutationOptions<Types.QuotationDtoApiResponse, ErrorType, { quotationId: string | number, body: Types.QuotationUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ quotationId, body }) => {
      const { data, error } = await apiClient.PUT('/Quotation/{quotationId}', {
        params: { path: { quotationId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Quotation/EstimateShipment/{estimateShipmentId}
 * 
 */
export function useGetquotationestimateshipment(
  { estimateShipmentId }: { estimateShipmentId: string | number },
  options?: Omit<UseQueryOptions<Types.QuotationBasicDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(estimateShipmentId) : ['api', '/Quotation/EstimateShipment/{estimateShipmentId}', { estimateShipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/EstimateShipment/{estimateShipmentId}', {
        params: { path: { estimateShipmentId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.QuotationBasicDtoApiResponse, ErrorType>>;
}

/**
 * POST /Quotation/Create
 * 
 */
export function usePostquotationcreate(
  options?: UseMutationOptions<Types.QuotationDtoApiResponse, ErrorType, Types.QuotationCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.QuotationCreateDto) => {
      const { data, error } = await apiClient.POST('/Quotation/Create', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.QuotationDtoApiResponse, ErrorType, Types.QuotationCreateDto>>;
}

/**
 * PUT /Quotation/UpdateQuotationToEstimateShipment
 * 
 */
export function usePutquotationupdatequotationtoestimateshipment(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.QuotationUpdateToEstimateShipmentDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.QuotationUpdateToEstimateShipmentDto) => {
      const { data, error } = await apiClient.PUT('/Quotation/UpdateQuotationToEstimateShipment', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.QuotationUpdateToEstimateShipmentDto>>;
}
