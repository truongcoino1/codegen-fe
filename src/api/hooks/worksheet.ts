/**
 * Worksheet Controller Hooks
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
import type * as Types from '../types/worksheet';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /WorkSheet/Search
 * 
 */
export function usePostworksheetsearch(
  options?: UseMutationOptions<Types.PostworksheetsearchResponse, ErrorType, Types.PostworksheetsearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetsearchResponse, ErrorType, Types.PostworksheetsearchBody>({
    mutationFn: async (body: Types.PostworksheetsearchBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Search', { body });
      if (error) throw error;
      return data as Types.PostworksheetsearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /WorkSheet/{id}/GetAllWorksheetEstimates
 * 
 */
export function useGetworksheetgetallworksheetestimates(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.GetworksheetgetallworksheetestimatesResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetworksheetgetallworksheetestimatesResponse>({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}/GetAllWorksheetEstimates', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}/GetAllWorksheetEstimates', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.GetworksheetgetallworksheetestimatesResponse;
    },
    ...options,
  });
}

/**
 * GET /WorkSheet/{id}
 * 
 */
export function useGetworksheet(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.GetworksheetResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetworksheetResponse>({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.GetworksheetResponse;
    },
    ...options,
  });
}

/**
 * PUT /WorkSheet/{id}
 * 
 */
export function usePutworksheet(
  options?: UseMutationOptions<Types.PutworksheetResponse, ErrorType, { id: string | number, body: Types.PutworksheetBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutworksheetResponse, ErrorType, { id: string | number, body: Types.PutworksheetBody }>({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/WorkSheet/{id}', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data as Types.PutworksheetResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/GetWorksheetsByEstimateId
 * 
 */
export function usePostworksheetgetworksheetsbyestimateid(
  options?: UseMutationOptions<Types.PostworksheetgetworksheetsbyestimateidResponse, ErrorType, Types.PostworksheetgetworksheetsbyestimateidBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetgetworksheetsbyestimateidResponse, ErrorType, Types.PostworksheetgetworksheetsbyestimateidBody>({
    mutationFn: async (body: Types.PostworksheetgetworksheetsbyestimateidBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/GetWorksheetsByEstimateId', { body });
      if (error) throw error;
      return data as Types.PostworksheetgetworksheetsbyestimateidResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/{id}/CreateWorksheetEstimates
 * 
 */
export function usePostworksheetcreateworksheetestimates(
  options?: UseMutationOptions<Types.PostworksheetcreateworksheetestimatesResponse, ErrorType, Types.PostworksheetcreateworksheetestimatesBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetcreateworksheetestimatesResponse, ErrorType, Types.PostworksheetcreateworksheetestimatesBody>({
    mutationFn: async (body: Types.PostworksheetcreateworksheetestimatesBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{id}/CreateWorksheetEstimates', { body });
      if (error) throw error;
      return data as Types.PostworksheetcreateworksheetestimatesResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/Create
 * 
 */
export function usePostworksheetcreate(
  options?: UseMutationOptions<Types.PostworksheetcreateResponse, ErrorType, Types.PostworksheetcreateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetcreateResponse, ErrorType, Types.PostworksheetcreateBody>({
    mutationFn: async (body: Types.PostworksheetcreateBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Create', { body });
      if (error) throw error;
      return data as Types.PostworksheetcreateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/{worksheetId}/AddEstimate
 * 
 */
export function usePostworksheetaddestimate(
  options?: UseMutationOptions<Types.PostworksheetaddestimateResponse, ErrorType, Types.PostworksheetaddestimateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetaddestimateResponse, ErrorType, Types.PostworksheetaddestimateBody>({
    mutationFn: async (body: Types.PostworksheetaddestimateBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{worksheetId}/AddEstimate', { body });
      if (error) throw error;
      return data as Types.PostworksheetaddestimateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /WorkSheet/ValidateWorkSheetName
 * 
 */
export function usePostworksheetvalidateworksheetname(
  options?: UseMutationOptions<Types.PostworksheetvalidateworksheetnameResponse, ErrorType, Types.PostworksheetvalidateworksheetnameBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostworksheetvalidateworksheetnameResponse, ErrorType, Types.PostworksheetvalidateworksheetnameBody>({
    mutationFn: async (body: Types.PostworksheetvalidateworksheetnameBody) => {
      const { data, error } = await apiClient.POST('/WorkSheet/ValidateWorkSheetName', { body });
      if (error) throw error;
      return data as Types.PostworksheetvalidateworksheetnameResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
