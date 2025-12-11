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
import { apiClient } from '../api-client';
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
  options?: UseMutationOptions<Types.WorksheetReducedDtoPagedResultApiResponse, ErrorType, Types.WorkSheetSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.WorkSheetSearchDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.WorksheetReducedDtoPagedResultApiResponse, ErrorType, Types.WorkSheetSearchDto>>;
}

/**
 * GET /WorkSheet/{id}/GetAllWorksheetEstimates
 * 
 */
export function useGetworksheetgetallworksheetestimates(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.WorksheetEstimateViewDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}/GetAllWorksheetEstimates', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}/GetAllWorksheetEstimates', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.WorksheetEstimateViewDtoListApiResponse, ErrorType>>;
}

/**
 * GET /WorkSheet/{id}
 * 
 */
export function useGetworksheet(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.WorksheetDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.worksheet?.detail ? apiKeys.worksheet.detail(id) : ['api', '/WorkSheet/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/WorkSheet/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.WorksheetDtoApiResponse, ErrorType>>;
}

/**
 * PUT /WorkSheet/{id}
 * 
 */
export function usePutworksheet(
  options?: UseMutationOptions<Types.WorksheetDtoApiResponse, ErrorType, { id: string | number, body: Types.WorksheetUpdateDto }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, body }) => {
      const { data, error } = await apiClient.PUT('/WorkSheet/{id}', {
        params: { path: { id } },
        body,
      });
      if (error) throw error;
      return data;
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
  options?: UseMutationOptions<Types.WorkSheetEntityListApiResponse, ErrorType, Types.GetWorksheetsByEstimateIdDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.GetWorksheetsByEstimateIdDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/GetWorksheetsByEstimateId', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.WorkSheetEntityListApiResponse, ErrorType, Types.GetWorksheetsByEstimateIdDto>>;
}

/**
 * POST /WorkSheet/{id}/CreateWorksheetEstimates
 * 
 */
export function usePostworksheetcreateworksheetestimates(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.CreateWorksheetEstimatesDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.CreateWorksheetEstimatesDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{id}/CreateWorksheetEstimates', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.CreateWorksheetEstimatesDto>>;
}

/**
 * POST /WorkSheet/Create
 * 
 */
export function usePostworksheetcreate(
  options?: UseMutationOptions<Types.WorksheetDtoApiResponse, ErrorType, Types.WorksheetCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.WorksheetCreateDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/Create', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.WorksheetDtoApiResponse, ErrorType, Types.WorksheetCreateDto>>;
}

/**
 * POST /WorkSheet/{worksheetId}/AddEstimate
 * 
 */
export function usePostworksheetaddestimate(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.AddEstimateToWorksheetDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.AddEstimateToWorksheetDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/{worksheetId}/AddEstimate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.AddEstimateToWorksheetDto>>;
}

/**
 * POST /WorkSheet/ValidateWorkSheetName
 * 
 */
export function usePostworksheetvalidateworksheetname(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.ValidateWorkSheetDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.ValidateWorkSheetDto) => {
      const { data, error } = await apiClient.POST('/WorkSheet/ValidateWorkSheetName', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.worksheet?.all ? apiKeys.worksheet.all() : ['api', 'WorkSheet'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.ValidateWorkSheetDto>>;
}
