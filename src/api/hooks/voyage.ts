/**
 * Voyage Controller Hooks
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
import type * as Types from '../types/voyage';

type ErrorType = {
  message: string;
  status?: number;
};


/**
 * POST /Voyage
 * 
 */
export function usePostvoyage(
  options?: UseMutationOptions<Types.VoyageCrudDtoApiResponse, ErrorType, Types.CreateVoyageFromEstimateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.CreateVoyageFromEstimateBody) => {
      const { data, error } = await apiClient.POST('/Voyage', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageCrudDtoApiResponse, ErrorType, Types.CreateVoyageFromEstimateBody>>;
}

/**
 * PUT /Voyage
 * 
 */
export function usePutvoyage(
  options?: UseMutationOptions<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageCrudDto) => {
      const { data, error } = await apiClient.PUT('/Voyage', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>>;
}

/**
 * PUT /Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 * 
 */
export function usePutvoyagechangesequencenumbernextvoyageidvesselid(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}', {
        params: { path: { voyageId, nextVoyageId, vesselId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 * 
 */
export function usePutvoyagevalidatecanchangesequencenumbernextvoyageidvesselid(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}', {
        params: { path: { voyageId, nextVoyageId, vesselId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}
 * 
 */
export function useGetvoyage(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageCrudDtoApiResponse, ErrorType>>;
}

/**
 * DELETE /Voyage/{voyageId}
 * 
 */
export function useDeletevoyage(
  options?: UseMutationOptions<Types.ValidationResultApiResponse, ErrorType, { voyageId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Search
 * 
 */
export function usePostvoyagesearch(
  options?: UseMutationOptions<Types.VoyageReducedDtoPagedResultApiResponse, ErrorType, Types.VoyageSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageSearchDto) => {
      const { data, error } = await apiClient.POST('/Voyage/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageReducedDtoPagedResultApiResponse, ErrorType, Types.VoyageSearchDto>>;
}

/**
 * POST /Voyage/{voyageId}/PLItems/Search
 * 
 */
export function usePostvoyageplitemssearch(
  options?: UseMutationOptions<Types.ProfitAndLossItemDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BaseSearch) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/PLItems/Search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.ProfitAndLossItemDtoPagedResultApiResponse, ErrorType, Types.BaseSearch>>;
}

/**
 * GET /Voyage/{voyageId}/minimal
 * 
 */
export function useGetvoyageminimal(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.MinimalVoyageDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/minimal', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/minimal', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.MinimalVoyageDtoApiResponse, ErrorType>>;
}

/**
 * GET /Voyage/CompareOverView/{voyageId}
 * 
 */
export function useGetvoyagecompareoverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/CompareOverView/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/CompareOverView/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageCrudDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Voyage/ConsecutivesUpdate
 * 
 */
export function usePutvoyageconsecutivesupdate(
  options?: UseMutationOptions<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageCrudDto) => {
      const { data, error } = await apiClient.PUT('/Voyage/ConsecutivesUpdate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>>;
}

/**
 * POST /Voyage/Calculate
 * 
 */
export function usePostvoyagecalculate(
  options?: UseMutationOptions<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageCrudDto) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>>;
}

/**
 * POST /Voyage/Calculate/NoRecalDistance
 * 
 */
export function usePostvoyagecalculatenorecaldistance(
  options?: UseMutationOptions<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageCrudDto) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate/NoRecalDistance', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageCrudDtoApiResponse, ErrorType, Types.VoyageCrudDto>>;
}

/**
 * GET /Voyage/itinerary/{id}
 * 
 */
export function useGetvoyageitinerary(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.ItineraryDetailDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(id) : ['api', '/Voyage/itinerary/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.ItineraryDetailDto, ErrorType>>;
}

/**
 * GET /Voyage/{voyageId}/EstimateLinks
 * 
 */
export function useGetvoyageestimatelinks(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageEstimateLinkReducedDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/EstimateLinks', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/EstimateLinks', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageEstimateLinkReducedDto, ErrorType>>;
}

/**
 * POST /Voyage/{voyageId}/EstimateLinks/{estimateId}
 * 
 */
export function usePostvoyageestimatelinks(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/EstimateLinks/{estimateId}', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BooleanApiResponse, ErrorType, Types.any>>;
}

/**
 * PUT /Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary
 * 
 */
export function usePutvoyageestimatelinksmarkasprimary(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { voyageId: string | number, estimateId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary', {
        params: { path: { voyageId, estimateId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/draft-estimate
 * 
 */
export function useGetvoyagedraftestimate(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.EstimateCrudDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/draft-estimate', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/draft-estimate', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.EstimateCrudDtoApiResponse, ErrorType>>;
}

/**
 * GET /Voyage/{voyageId}/itineraries
 * 
 */
export function useGetvoyageitineraries(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageIteneraryItemSearchDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageIteneraryItemSearchDto, ErrorType>>;
}

/**
 * GET /Voyage/{voyageId}/itineraries/{itineraryId}
 * 
 */
export function useGetvoyageitineraries2(
  { voyageId, itineraryId }: { voyageId: string | number, itineraryId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageIteneraryItemSearchDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries/{itineraryId}', { voyageId, itineraryId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries/{itineraryId}', {
        params: { path: { voyageId, itineraryId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageIteneraryItemSearchDto, ErrorType>>;
}

/**
 * PUT /itinerary/{itineraryId}/SyncToDaDesk
 * 
 */
export function usePutitinerarysynctodadesk(
  options?: UseMutationOptions<Types.VoyageIteneraryItemDto, ErrorType, { itineraryId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itineraryId, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/SyncToDaDesk', {
        params: { path: { itineraryId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.itinerary?.all ? apiKeys.itinerary.all() : ['api', 'itinerary'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}
 * 
 */
export function usePutitineraryunsyncfromdadesk(
  options?: UseMutationOptions<Types.VoyageIteneraryItemDto, ErrorType, { itineraryId: string | number, interfaceUniqueReference: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ itineraryId, interfaceUniqueReference, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}', {
        params: { path: { itineraryId, interfaceUniqueReference } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.itinerary?.all ? apiKeys.itinerary.all() : ['api', 'itinerary'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/SyncActivities
 * 
 */
export function usePostvoyageitinerarysyncactivities(
  options?: UseMutationOptions<Types.IteneraryActivityDto, ErrorType, Types.IteneraryActivityDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.IteneraryActivityDto) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/SyncActivities', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.IteneraryActivityDto, ErrorType, Types.IteneraryActivityDto>>;
}

/**
 * POST /Voyage/itinerary/{itineraryId}/ApplyDefault
 * 
 */
export function usePostvoyageitineraryapplydefault(
  options?: UseMutationOptions<Types.IteneraryActivityDto, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/ApplyDefault', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.IteneraryActivityDto, ErrorType, Types.any>>;
}

/**
 * POST /Voyage/itinerary/{itineraryId}/receivalEvents
 * 
 */
export function usePostvoyageitineraryreceivalevents(
  options?: UseMutationOptions<Types.VoyageBunkerEventDto, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/receivalEvents', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageBunkerEventDto, ErrorType, Types.any>>;
}

/**
 * POST /Voyage/{voyageId}/BunkerLots
 * 
 */
export function usePostvoyagebunkerlots(
  options?: UseMutationOptions<Types.BunkerLotBaseDto, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/BunkerLots', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BunkerLotBaseDto, ErrorType, Types.any>>;
}

/**
 * GET /Voyage/{voyageId}/ProfitAndLosses
 * 
 */
export function useGetvoyageprofitandlosses(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageProfitAndLossCompareDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ProfitAndLosses', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ProfitAndLosses', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageProfitAndLossCompareDtoApiResponse, ErrorType>>;
}

/**
 * POST /Voyage/{voyageId}/CurrentBunkerLots
 * 
 */
export function usePostvoyagecurrentbunkerlots(
  options?: UseMutationOptions<Types.BunkerLotBaseDto, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/CurrentBunkerLots', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BunkerLotBaseDto, ErrorType, Types.any>>;
}

/**
 * GET /Voyage/{voyageId}/bunker-overview
 * 
 */
export function useGetvoyagebunkeroverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.BunkerOverviewDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/bunker-overview', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/bunker-overview', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.BunkerOverviewDto, ErrorType>>;
}

/**
 * GET /Voyage/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetvoyagebunkerorderdetail(
  { bunkerOderId }: { bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<Types.BunkerOrderCrudDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerOderId) : ['api', '/Voyage/bunker-order-detail/{bunkerOderId}', { bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-order-detail/{bunkerOderId}', {
        params: { path: { bunkerOderId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.BunkerOrderCrudDto, ErrorType>>;
}

/**
 * POST /Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail
 * 
 */
export function usePostvoyagebunkerorderdetailsendemail(
  options?: UseMutationOptions<Types.SednaMessageResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.SednaMessageResponse, ErrorType, Types.any>>;
}

/**
 * POST /Voyage/bunker-order
 * 
 */
export function usePostvoyagebunkerorder(
  options?: UseMutationOptions<Types.BunkerOrderCrudDto, ErrorType, Types.Request>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.Request) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BunkerOrderCrudDto, ErrorType, Types.Request>>;
}

/**
 * POST /Voyage/bunker-order/calculate-costs
 * 
 */
export function usePostvoyagebunkerordercalculatecosts(
  options?: UseMutationOptions<Types.BunkerOrderCrudDto, ErrorType, Types.BunkerOrderCrudDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BunkerOrderCrudDto) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/calculate-costs', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BunkerOrderCrudDto, ErrorType, Types.BunkerOrderCrudDto>>;
}

/**
 * GET /Voyage/bunker-lot-detail/{bunkerLotId}
 * 
 */
export function useGetvoyagebunkerlotdetail(
  { bunkerLotId }: { bunkerLotId: string | number },
  options?: Omit<UseQueryOptions<Types.BunkerLotConsumptionBaseDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerLotId) : ['api', '/Voyage/bunker-lot-detail/{bunkerLotId}', { bunkerLotId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-lot-detail/{bunkerLotId}', {
        params: { path: { bunkerLotId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.BunkerLotConsumptionBaseDto, ErrorType>>;
}

/**
 * GET /Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetvoyageitinerarybunkerorderdetail(
  { itineraryId, bunkerOderId }: { itineraryId: string | number, bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<Types.BunkerOrderCrudDto, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(itineraryId) : ['api', '/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}', { itineraryId, bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}', {
        params: { path: { itineraryId, bunkerOderId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.BunkerOrderCrudDto, ErrorType>>;
}

/**
 * DELETE /Voyage/bunker-order/{id}
 * 
 */
export function useDeletevoyagebunkerorder(
  options?: UseMutationOptions<Types.BunkerOrderCrudDto, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/bunker-order/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order/approve-invoices
 * 
 */
export function usePostvoyagebunkerorderapproveinvoices(
  options?: UseMutationOptions<Types.BunkerOrderCrudDto, ErrorType, Types.BunkerInvoicesApprovalDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.BunkerInvoicesApprovalDto) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/approve-invoices', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.BunkerOrderCrudDto, ErrorType, Types.BunkerInvoicesApprovalDto>>;
}

/**
 * GET /Voyage/{voyageId}/ShipmentRelationships
 * 
 */
export function useGetvoyageshipmentrelationships(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.OccupiedByEntityRecordIEnumerableApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ShipmentRelationships', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ShipmentRelationships', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.OccupiedByEntityRecordIEnumerableApiResponse, ErrorType>>;
}

/**
 * GET /Voyage/GetSuggestedVoyageNumber/{vesselId}
 * 
 */
export function useGetvoyagegetsuggestedvoyagenumber(
  { vesselId }: { vesselId: string | number },
  options?: Omit<UseQueryOptions<Types.unknown, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(vesselId) : ['api', '/Voyage/GetSuggestedVoyageNumber/{vesselId}', { vesselId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/GetSuggestedVoyageNumber/{vesselId}', {
        params: { path: { vesselId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.unknown, ErrorType>>;
}

/**
 * DELETE /Voyage/{id}/clean-reported-data
 * 
 */
export function useDeletevoyagecleanreporteddata(
  options?: UseMutationOptions<Types.unknown, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{id}/clean-reported-data', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/remarks/search
 * 
 */
export function usePostvoyageremarkssearch(
  options?: UseMutationOptions<Types.VoyageRemarkDtoPagedResultApiResponse, ErrorType, Types.VoyageRemarkSearchDto>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.VoyageRemarkSearchDto) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks/search', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageRemarkDtoPagedResultApiResponse, ErrorType, Types.VoyageRemarkSearchDto>>;
}

/**
 * GET /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function useGetvoyageremarks(
  { voyageId, remarkId }: { voyageId: string | number, remarkId: string | number },
  options?: Omit<UseQueryOptions<Types.VoyageRemarkDtoApiResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/remarks/{remarkId}', { voyageId, remarkId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.VoyageRemarkDtoApiResponse, ErrorType>>;
}

/**
 * PUT /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function usePutvoyageremarks(
  options?: UseMutationOptions<Types.VoyageRemarkDtoApiResponse, ErrorType, { voyageId: string | number, remarkId: string | number, body: Types.any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, remarkId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
        body,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function useDeletevoyageremarks(
  options?: UseMutationOptions<Types.BooleanApiResponse, ErrorType, { voyageId: string | number, remarkId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ voyageId, remarkId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/remarks
 * 
 */
export function usePostvoyageremarks(
  options?: UseMutationOptions<Types.VoyageRemarkDtoApiResponse, ErrorType, Types.any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.any) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.VoyageRemarkDtoApiResponse, ErrorType, Types.any>>;
}
