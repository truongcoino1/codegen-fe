/**
 * Bookmark Controller Hooks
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
import type * as Types from '../types/bookmark';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * GET /Bookmark/GetUserBookmarks
 * 
 */
export function useGetbookmarkgetuserbookmarks(
  params?: Types.GetbookmarkgetuserbookmarksParams,
  options?: Omit<UseQueryOptions<Types.GetbookmarkgetuserbookmarksResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetbookmarkgetuserbookmarksResponse>({
    queryKey: apiKeys.bookmark?.list ? apiKeys.bookmark.list(params) : ['api', '/Bookmark/GetUserBookmarks', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Bookmark/GetUserBookmarks', params ? { params } : undefined);
      if (error) throw error;
      return data as Types.GetbookmarkgetuserbookmarksResponse;
    },
    ...options,
  });
}

/**
 * POST /Bookmark
 * 
 */
export function usePostbookmark(
  options?: UseMutationOptions<Types.PostbookmarkResponse, ErrorType, Types.PostbookmarkBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostbookmarkResponse, ErrorType, Types.PostbookmarkBody>({
    mutationFn: async (body: Types.PostbookmarkBody) => {
      const { data, error } = await apiClient.POST('/Bookmark', { body });
      if (error) throw error;
      return data as Types.PostbookmarkResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Bookmark/{id}
 * 
 */
export function useDeletebookmark(
  options?: UseMutationOptions<Types.DeletebookmarkResponse, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletebookmarkResponse, ErrorType, { id: string | number }>({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Bookmark/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.DeletebookmarkResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
