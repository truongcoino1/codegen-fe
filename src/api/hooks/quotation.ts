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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostquotationsearchResponse, ErrorType, Types.PostquotationsearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostquotationsearchResponse, ErrorType, Types.PostquotationsearchBody>({
    mutationFn: async (body: Types.PostquotationsearchBody) => {
      const { data, error } = await apiClient.POST('/Quotation/Search', { body });
      if (error) throw error;
      return data as Types.PostquotationsearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Quotation/{quotationId}
 * 
 */
export function useGetquotation(
  { quotationId }: { quotationId: string | number },
  options?: Omit<UseQueryOptions<Types.GetquotationResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetquotationResponse>({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(quotationId) : ['api', '/Quotation/{quotationId}', { quotationId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/{quotationId}', {
        params: { path: { quotationId } },
      });
      if (error) throw error;
      return data as Types.GetquotationResponse;
    },
    ...options,
  });
}

/**
 * PUT /Quotation/{quotationId}
 * 
 */
export function usePutquotation(
  options?: UseMutationOptions<Types.PutquotationResponse, ErrorType, { quotationId: string | number, body: Types.PutquotationBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutquotationResponse, ErrorType, { quotationId: string | number, body: Types.PutquotationBody }>({
    mutationFn: async ({ quotationId, body }) => {
      const { data, error } = await apiClient.PUT('/Quotation/{quotationId}', {
        params: { path: { quotationId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutquotationResponse;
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
  options?: Omit<UseQueryOptions<Types.GetquotationestimateshipmentResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetquotationestimateshipmentResponse>({
    queryKey: apiKeys.quotation?.detail ? apiKeys.quotation.detail(estimateShipmentId) : ['api', '/Quotation/EstimateShipment/{estimateShipmentId}', { estimateShipmentId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Quotation/EstimateShipment/{estimateShipmentId}', {
        params: { path: { estimateShipmentId } },
      });
      if (error) throw error;
      return data as Types.GetquotationestimateshipmentResponse;
    },
    ...options,
  });
}

/**
 * POST /Quotation/Create
 * 
 */
export function usePostquotationcreate(
  options?: UseMutationOptions<Types.PostquotationcreateResponse, ErrorType, Types.PostquotationcreateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostquotationcreateResponse, ErrorType, Types.PostquotationcreateBody>({
    mutationFn: async (body: Types.PostquotationcreateBody) => {
      const { data, error } = await apiClient.POST('/Quotation/Create', { body });
      if (error) throw error;
      return data as Types.PostquotationcreateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Quotation/UpdateQuotationToEstimateShipment
 * 
 */
export function usePutquotationupdatequotationtoestimateshipment(
  options?: UseMutationOptions<Types.PutquotationupdatequotationtoestimateshipmentResponse, ErrorType, Types.PutquotationupdatequotationtoestimateshipmentBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutquotationupdatequotationtoestimateshipmentResponse, ErrorType, Types.PutquotationupdatequotationtoestimateshipmentBody>({
    mutationFn: async (body: Types.PutquotationupdatequotationtoestimateshipmentBody) => {
      const { data, error } = await apiClient.PUT('/Quotation/UpdateQuotationToEstimateShipment', { body });
      if (error) throw error;
      return data as Types.PutquotationupdatequotationtoestimateshipmentResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.quotation?.all ? apiKeys.quotation.all() : ['api', 'Quotation'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
