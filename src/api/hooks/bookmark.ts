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
import { apiClient } from '../api-client';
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
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.BookmarkDtoListApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.bookmark?.list ? apiKeys.bookmark.list(params) : ['api', '/Bookmark/GetUserBookmarks', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Bookmark/GetUserBookmarks', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.BookmarkDtoListApiResponse, ErrorType>>;
}

/**
 * POST /Bookmark
 * 
 */
export function usePostbookmark(
  options?: UseMutationOptions<Types.BookmarkDtoApiResponse, ErrorType, Types.BookmarkCreateDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BookmarkCreateDto) => {
      const { data, error } = await apiClient.POST('/Bookmark', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BookmarkDtoApiResponse, ErrorType, Types.BookmarkCreateDto>>;
}

/**
 * DELETE /Bookmark/{id}
 * 
 */
export function useDeletebookmark(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Bookmark/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.bookmark?.all ? apiKeys.bookmark.all() : ['api', 'Bookmark'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
