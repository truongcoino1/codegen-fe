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
import apiClient from '@/lib/api-client';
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
  options?: UseMutationOptions<Types.PostvoyageResponse, ErrorType, Types.PostvoyageBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageResponse, ErrorType, Types.PostvoyageBody>({
    mutationFn: async (body: Types.PostvoyageBody) => {
      const { data, error } = await apiClient.POST('/Voyage', { body });
      if (error) throw error;
      return data as Types.PostvoyageResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage
 * 
 */
export function usePutvoyage(
  options?: UseMutationOptions<Types.PutvoyageResponse, ErrorType, Types.PutvoyageBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyageResponse, ErrorType, Types.PutvoyageBody>({
    mutationFn: async (body: Types.PutvoyageBody) => {
      const { data, error } = await apiClient.PUT('/Voyage', { body });
      if (error) throw error;
      return data as Types.PutvoyageResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 * 
 */
export function usePutvoyagechangesequencenumbernextvoyageidvesselid(
  options?: UseMutationOptions<Types.PutvoyagechangesequencenumbernextvoyageidvesselidResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.PutvoyagechangesequencenumbernextvoyageidvesselidBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyagechangesequencenumbernextvoyageidvesselidResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.PutvoyagechangesequencenumbernextvoyageidvesselidBody }>({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}', {
        params: { path: { voyageId, nextVoyageId, vesselId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvoyagechangesequencenumbernextvoyageidvesselidResponse;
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
  options?: UseMutationOptions<Types.PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidResponse, ErrorType, { voyageId: string | number, nextVoyageId: string | number, vesselId: string | number, body: Types.PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidBody }>({
    mutationFn: async ({ voyageId, nextVoyageId, vesselId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}', {
        params: { path: { voyageId, nextVoyageId, vesselId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidResponse;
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
  options?: Omit<UseQueryOptions<Types.GetvoyageResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageResponse;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{voyageId}
 * 
 */
export function useDeletevoyage(
  options?: UseMutationOptions<Types.DeletevoyageResponse, ErrorType, { voyageId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletevoyageResponse, ErrorType, { voyageId: string | number }>({
    mutationFn: async ({ voyageId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.DeletevoyageResponse;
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
  options?: UseMutationOptions<Types.PostvoyagesearchResponse, ErrorType, Types.PostvoyagesearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagesearchResponse, ErrorType, Types.PostvoyagesearchBody>({
    mutationFn: async (body: Types.PostvoyagesearchBody) => {
      const { data, error } = await apiClient.POST('/Voyage/Search', { body });
      if (error) throw error;
      return data as Types.PostvoyagesearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/PLItems/Search
 * 
 */
export function usePostvoyageplitemssearch(
  options?: UseMutationOptions<Types.PostvoyageplitemssearchResponse, ErrorType, Types.PostvoyageplitemssearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageplitemssearchResponse, ErrorType, Types.PostvoyageplitemssearchBody>({
    mutationFn: async (body: Types.PostvoyageplitemssearchBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/PLItems/Search', { body });
      if (error) throw error;
      return data as Types.PostvoyageplitemssearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/minimal
 * 
 */
export function useGetvoyageminimal(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageminimalResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageminimalResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/minimal', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/minimal', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageminimalResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/CompareOverView/{voyageId}
 * 
 */
export function useGetvoyagecompareoverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyagecompareoverviewResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagecompareoverviewResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/CompareOverView/{voyageId}', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/CompareOverView/{voyageId}', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagecompareoverviewResponse;
    },
    ...options,
  });
}

/**
 * PUT /Voyage/ConsecutivesUpdate
 * 
 */
export function usePutvoyageconsecutivesupdate(
  options?: UseMutationOptions<Types.PutvoyageconsecutivesupdateResponse, ErrorType, Types.PutvoyageconsecutivesupdateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyageconsecutivesupdateResponse, ErrorType, Types.PutvoyageconsecutivesupdateBody>({
    mutationFn: async (body: Types.PutvoyageconsecutivesupdateBody) => {
      const { data, error } = await apiClient.PUT('/Voyage/ConsecutivesUpdate', { body });
      if (error) throw error;
      return data as Types.PutvoyageconsecutivesupdateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Calculate
 * 
 */
export function usePostvoyagecalculate(
  options?: UseMutationOptions<Types.PostvoyagecalculateResponse, ErrorType, Types.PostvoyagecalculateBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagecalculateResponse, ErrorType, Types.PostvoyagecalculateBody>({
    mutationFn: async (body: Types.PostvoyagecalculateBody) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate', { body });
      if (error) throw error;
      return data as Types.PostvoyagecalculateResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/Calculate/NoRecalDistance
 * 
 */
export function usePostvoyagecalculatenorecaldistance(
  options?: UseMutationOptions<Types.PostvoyagecalculatenorecaldistanceResponse, ErrorType, Types.PostvoyagecalculatenorecaldistanceBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagecalculatenorecaldistanceResponse, ErrorType, Types.PostvoyagecalculatenorecaldistanceBody>({
    mutationFn: async (body: Types.PostvoyagecalculatenorecaldistanceBody) => {
      const { data, error } = await apiClient.POST('/Voyage/Calculate/NoRecalDistance', { body });
      if (error) throw error;
      return data as Types.PostvoyagecalculatenorecaldistanceResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/itinerary/{id}
 * 
 */
export function useGetvoyageitinerary(
  { id }: { id: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageitineraryResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageitineraryResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(id) : ['api', '/Voyage/itinerary/{id}', { id }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.GetvoyageitineraryResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/EstimateLinks
 * 
 */
export function useGetvoyageestimatelinks(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageestimatelinksResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageestimatelinksResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/EstimateLinks', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/EstimateLinks', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageestimatelinksResponse;
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/EstimateLinks/{estimateId}
 * 
 */
export function usePostvoyageestimatelinks(
  options?: UseMutationOptions<Types.PostvoyageestimatelinksResponse, ErrorType, Types.PostvoyageestimatelinksBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageestimatelinksResponse, ErrorType, Types.PostvoyageestimatelinksBody>({
    mutationFn: async (body: Types.PostvoyageestimatelinksBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/EstimateLinks/{estimateId}', { body });
      if (error) throw error;
      return data as Types.PostvoyageestimatelinksResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * PUT /Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary
 * 
 */
export function usePutvoyageestimatelinksmarkasprimary(
  options?: UseMutationOptions<Types.PutvoyageestimatelinksmarkasprimaryResponse, ErrorType, { voyageId: string | number, estimateId: string | number, body: Types.PutvoyageestimatelinksmarkasprimaryBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyageestimatelinksmarkasprimaryResponse, ErrorType, { voyageId: string | number, estimateId: string | number, body: Types.PutvoyageestimatelinksmarkasprimaryBody }>({
    mutationFn: async ({ voyageId, estimateId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary', {
        params: { path: { voyageId, estimateId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvoyageestimatelinksmarkasprimaryResponse;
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
  options?: Omit<UseQueryOptions<Types.GetvoyagedraftestimateResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagedraftestimateResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/draft-estimate', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/draft-estimate', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagedraftestimateResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/itineraries
 * 
 */
export function useGetvoyageitineraries(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageitinerariesResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageitinerariesResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageitinerariesResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/itineraries/{itineraryId}
 * 
 */
export function useGetvoyageitineraries2(
  { voyageId, itineraryId }: { voyageId: string | number, itineraryId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageitinerariesResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageitinerariesResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/itineraries/{itineraryId}', { voyageId, itineraryId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/itineraries/{itineraryId}', {
        params: { path: { voyageId, itineraryId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageitinerariesResponse;
    },
    ...options,
  });
}

/**
 * PUT /itinerary/{itineraryId}/SyncToDaDesk
 * 
 */
export function usePutitinerarysynctodadesk(
  options?: UseMutationOptions<Types.PutitinerarysynctodadeskResponse, ErrorType, { itineraryId: string | number, body: Types.PutitinerarysynctodadeskBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutitinerarysynctodadeskResponse, ErrorType, { itineraryId: string | number, body: Types.PutitinerarysynctodadeskBody }>({
    mutationFn: async ({ itineraryId, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/SyncToDaDesk', {
        params: { path: { itineraryId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutitinerarysynctodadeskResponse;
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
  options?: UseMutationOptions<Types.PutitineraryunsyncfromdadeskResponse, ErrorType, { itineraryId: string | number, interfaceUniqueReference: string | number, body: Types.PutitineraryunsyncfromdadeskBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutitineraryunsyncfromdadeskResponse, ErrorType, { itineraryId: string | number, interfaceUniqueReference: string | number, body: Types.PutitineraryunsyncfromdadeskBody }>({
    mutationFn: async ({ itineraryId, interfaceUniqueReference, body }) => {
      const { data, error } = await apiClient.PUT('/itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}', {
        params: { path: { itineraryId, interfaceUniqueReference } },
        body,
      });
      if (error) throw error;
      return data as Types.PutitineraryunsyncfromdadeskResponse;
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
  options?: UseMutationOptions<Types.PostvoyageitinerarysyncactivitiesResponse, ErrorType, Types.PostvoyageitinerarysyncactivitiesBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageitinerarysyncactivitiesResponse, ErrorType, Types.PostvoyageitinerarysyncactivitiesBody>({
    mutationFn: async (body: Types.PostvoyageitinerarysyncactivitiesBody) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/SyncActivities', { body });
      if (error) throw error;
      return data as Types.PostvoyageitinerarysyncactivitiesResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/ApplyDefault
 * 
 */
export function usePostvoyageitineraryapplydefault(
  options?: UseMutationOptions<Types.PostvoyageitineraryapplydefaultResponse, ErrorType, Types.PostvoyageitineraryapplydefaultBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageitineraryapplydefaultResponse, ErrorType, Types.PostvoyageitineraryapplydefaultBody>({
    mutationFn: async (body: Types.PostvoyageitineraryapplydefaultBody) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/ApplyDefault', { body });
      if (error) throw error;
      return data as Types.PostvoyageitineraryapplydefaultResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/itinerary/{itineraryId}/receivalEvents
 * 
 */
export function usePostvoyageitineraryreceivalevents(
  options?: UseMutationOptions<Types.PostvoyageitineraryreceivaleventsResponse, ErrorType, Types.PostvoyageitineraryreceivaleventsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageitineraryreceivaleventsResponse, ErrorType, Types.PostvoyageitineraryreceivaleventsBody>({
    mutationFn: async (body: Types.PostvoyageitineraryreceivaleventsBody) => {
      const { data, error } = await apiClient.POST('/Voyage/itinerary/{itineraryId}/receivalEvents', { body });
      if (error) throw error;
      return data as Types.PostvoyageitineraryreceivaleventsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/BunkerLots
 * 
 */
export function usePostvoyagebunkerlots(
  options?: UseMutationOptions<Types.PostvoyagebunkerlotsResponse, ErrorType, Types.PostvoyagebunkerlotsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagebunkerlotsResponse, ErrorType, Types.PostvoyagebunkerlotsBody>({
    mutationFn: async (body: Types.PostvoyagebunkerlotsBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/BunkerLots', { body });
      if (error) throw error;
      return data as Types.PostvoyagebunkerlotsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/ProfitAndLosses
 * 
 */
export function useGetvoyageprofitandlosses(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageprofitandlossesResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageprofitandlossesResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ProfitAndLosses', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ProfitAndLosses', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageprofitandlossesResponse;
    },
    ...options,
  });
}

/**
 * POST /Voyage/{voyageId}/CurrentBunkerLots
 * 
 */
export function usePostvoyagecurrentbunkerlots(
  options?: UseMutationOptions<Types.PostvoyagecurrentbunkerlotsResponse, ErrorType, Types.PostvoyagecurrentbunkerlotsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagecurrentbunkerlotsResponse, ErrorType, Types.PostvoyagecurrentbunkerlotsBody>({
    mutationFn: async (body: Types.PostvoyagecurrentbunkerlotsBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/CurrentBunkerLots', { body });
      if (error) throw error;
      return data as Types.PostvoyagecurrentbunkerlotsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/bunker-overview
 * 
 */
export function useGetvoyagebunkeroverview(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyagebunkeroverviewResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagebunkeroverviewResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/bunker-overview', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/bunker-overview', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagebunkeroverviewResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetvoyagebunkerorderdetail(
  { bunkerOderId }: { bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyagebunkerorderdetailResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagebunkerorderdetailResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerOderId) : ['api', '/Voyage/bunker-order-detail/{bunkerOderId}', { bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-order-detail/{bunkerOderId}', {
        params: { path: { bunkerOderId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagebunkerorderdetailResponse;
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail
 * 
 */
export function usePostvoyagebunkerorderdetailsendemail(
  options?: UseMutationOptions<Types.PostvoyagebunkerorderdetailsendemailResponse, ErrorType, Types.PostvoyagebunkerorderdetailsendemailBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagebunkerorderdetailsendemailResponse, ErrorType, Types.PostvoyagebunkerorderdetailsendemailBody>({
    mutationFn: async (body: Types.PostvoyagebunkerorderdetailsendemailBody) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail', { body });
      if (error) throw error;
      return data as Types.PostvoyagebunkerorderdetailsendemailResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order
 * 
 */
export function usePostvoyagebunkerorder(
  options?: UseMutationOptions<Types.PostvoyagebunkerorderResponse, ErrorType, Types.PostvoyagebunkerorderBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagebunkerorderResponse, ErrorType, Types.PostvoyagebunkerorderBody>({
    mutationFn: async (body: Types.PostvoyagebunkerorderBody) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order', { body });
      if (error) throw error;
      return data as Types.PostvoyagebunkerorderResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * POST /Voyage/bunker-order/calculate-costs
 * 
 */
export function usePostvoyagebunkerordercalculatecosts(
  options?: UseMutationOptions<Types.PostvoyagebunkerordercalculatecostsResponse, ErrorType, Types.PostvoyagebunkerordercalculatecostsBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagebunkerordercalculatecostsResponse, ErrorType, Types.PostvoyagebunkerordercalculatecostsBody>({
    mutationFn: async (body: Types.PostvoyagebunkerordercalculatecostsBody) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/calculate-costs', { body });
      if (error) throw error;
      return data as Types.PostvoyagebunkerordercalculatecostsResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/bunker-lot-detail/{bunkerLotId}
 * 
 */
export function useGetvoyagebunkerlotdetail(
  { bunkerLotId }: { bunkerLotId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyagebunkerlotdetailResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagebunkerlotdetailResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(bunkerLotId) : ['api', '/Voyage/bunker-lot-detail/{bunkerLotId}', { bunkerLotId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/bunker-lot-detail/{bunkerLotId}', {
        params: { path: { bunkerLotId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagebunkerlotdetailResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}
 * 
 */
export function useGetvoyageitinerarybunkerorderdetail(
  { itineraryId, bunkerOderId }: { itineraryId: string | number, bunkerOderId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageitinerarybunkerorderdetailResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageitinerarybunkerorderdetailResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(itineraryId) : ['api', '/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}', { itineraryId, bunkerOderId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}', {
        params: { path: { itineraryId, bunkerOderId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageitinerarybunkerorderdetailResponse;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/bunker-order/{id}
 * 
 */
export function useDeletevoyagebunkerorder(
  options?: UseMutationOptions<Types.DeletevoyagebunkerorderResponse, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletevoyagebunkerorderResponse, ErrorType, { id: string | number }>({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/bunker-order/{id}', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.DeletevoyagebunkerorderResponse;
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
  options?: UseMutationOptions<Types.PostvoyagebunkerorderapproveinvoicesResponse, ErrorType, Types.PostvoyagebunkerorderapproveinvoicesBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyagebunkerorderapproveinvoicesResponse, ErrorType, Types.PostvoyagebunkerorderapproveinvoicesBody>({
    mutationFn: async (body: Types.PostvoyagebunkerorderapproveinvoicesBody) => {
      const { data, error } = await apiClient.POST('/Voyage/bunker-order/approve-invoices', { body });
      if (error) throw error;
      return data as Types.PostvoyagebunkerorderapproveinvoicesResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/ShipmentRelationships
 * 
 */
export function useGetvoyageshipmentrelationships(
  { voyageId }: { voyageId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageshipmentrelationshipsResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageshipmentrelationshipsResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/ShipmentRelationships', { voyageId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/ShipmentRelationships', {
        params: { path: { voyageId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageshipmentrelationshipsResponse;
    },
    ...options,
  });
}

/**
 * GET /Voyage/GetSuggestedVoyageNumber/{vesselId}
 * 
 */
export function useGetvoyagegetsuggestedvoyagenumber(
  { vesselId }: { vesselId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyagegetsuggestedvoyagenumberResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyagegetsuggestedvoyagenumberResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(vesselId) : ['api', '/Voyage/GetSuggestedVoyageNumber/{vesselId}', { vesselId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/GetSuggestedVoyageNumber/{vesselId}', {
        params: { path: { vesselId } },
      });
      if (error) throw error;
      return data as Types.GetvoyagegetsuggestedvoyagenumberResponse;
    },
    ...options,
  });
}

/**
 * DELETE /Voyage/{id}/clean-reported-data
 * 
 */
export function useDeletevoyagecleanreporteddata(
  options?: UseMutationOptions<Types.DeletevoyagecleanreporteddataResponse, ErrorType, { id: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletevoyagecleanreporteddataResponse, ErrorType, { id: string | number }>({
    mutationFn: async ({ id }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{id}/clean-reported-data', {
        params: { path: { id } },
      });
      if (error) throw error;
      return data as Types.DeletevoyagecleanreporteddataResponse;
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
  options?: UseMutationOptions<Types.PostvoyageremarkssearchResponse, ErrorType, Types.PostvoyageremarkssearchBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageremarkssearchResponse, ErrorType, Types.PostvoyageremarkssearchBody>({
    mutationFn: async (body: Types.PostvoyageremarkssearchBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks/search', { body });
      if (error) throw error;
      return data as Types.PostvoyageremarkssearchResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}

/**
 * GET /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function useGetvoyageremarks(
  { voyageId, remarkId }: { voyageId: string | number, remarkId: string | number },
  options?: Omit<UseQueryOptions<Types.GetvoyageremarksResponse, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Types.GetvoyageremarksResponse>({
    queryKey: apiKeys.voyage?.detail ? apiKeys.voyage.detail(voyageId) : ['api', '/Voyage/{voyageId}/remarks/{remarkId}', { voyageId, remarkId }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
      });
      if (error) throw error;
      return data as Types.GetvoyageremarksResponse;
    },
    ...options,
  });
}

/**
 * PUT /Voyage/{voyageId}/remarks/{remarkId}
 * 
 */
export function usePutvoyageremarks(
  options?: UseMutationOptions<Types.PutvoyageremarksResponse, ErrorType, { voyageId: string | number, remarkId: string | number, body: Types.PutvoyageremarksBody }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PutvoyageremarksResponse, ErrorType, { voyageId: string | number, remarkId: string | number, body: Types.PutvoyageremarksBody }>({
    mutationFn: async ({ voyageId, remarkId, body }) => {
      const { data, error } = await apiClient.PUT('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
        body,
      });
      if (error) throw error;
      return data as Types.PutvoyageremarksResponse;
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
  options?: UseMutationOptions<Types.DeletevoyageremarksResponse, ErrorType, { voyageId: string | number, remarkId: string | number }>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.DeletevoyageremarksResponse, ErrorType, { voyageId: string | number, remarkId: string | number }>({
    mutationFn: async ({ voyageId, remarkId }) => {
      const { data, error } = await apiClient.DELETE('/Voyage/{voyageId}/remarks/{remarkId}', {
        params: { path: { voyageId, remarkId } },
      });
      if (error) throw error;
      return data as Types.DeletevoyageremarksResponse;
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
  options?: UseMutationOptions<Types.PostvoyageremarksResponse, ErrorType, Types.PostvoyageremarksBody>
) {
  const queryClient = useQueryClient();
  
  return useMutation<Types.PostvoyageremarksResponse, ErrorType, Types.PostvoyageremarksBody>({
    mutationFn: async (body: Types.PostvoyageremarksBody) => {
      const { data, error } = await apiClient.POST('/Voyage/{voyageId}/remarks', { body });
      if (error) throw error;
      return data as Types.PostvoyageremarksResponse;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: apiKeys.voyage?.all ? apiKeys.voyage.all() : ['api', 'Voyage'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}
