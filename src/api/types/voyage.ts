/**
 * Voyage Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Voyage
 */
export type PostvoyageResponse = paths['/Voyage']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage
 */
export type PostvoyageBody = paths['/Voyage']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Voyage
 */
export type PutvoyageResponse = paths['/Voyage']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage
 */
export type PutvoyageBody = paths['/Voyage']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 */
export type PutvoyagechangesequencenumbernextvoyageidvesselidResponse = paths['/Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 */
export type PutvoyagechangesequencenumbernextvoyageidvesselidBody = paths['/Voyage/ChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 */
export type PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidResponse = paths['/Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}
 */
export type PutvoyagevalidatecanchangesequencenumbernextvoyageidvesselidBody = paths['/Voyage/ValidateCanChangeSequenceNumber/{voyageId}/NextVoyageId/{nextVoyageId}/VesselId/{vesselId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}
 */
export type GetvoyageResponse = paths['/Voyage/{voyageId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for DELETE /Voyage/{voyageId}
 */
export type DeletevoyageResponse = paths['/Voyage/{voyageId}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/Search
 */
export type PostvoyagesearchResponse = paths['/Voyage/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/Search
 */
export type PostvoyagesearchBody = paths['/Voyage/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/{voyageId}/PLItems/Search
 */
export type PostvoyageplitemssearchResponse = paths['/Voyage/{voyageId}/PLItems/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/PLItems/Search
 */
export type PostvoyageplitemssearchBody = paths['/Voyage/{voyageId}/PLItems/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/minimal
 */
export type GetvoyageminimalResponse = paths['/Voyage/{voyageId}/minimal']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/CompareOverView/{voyageId}
 */
export type GetvoyagecompareoverviewResponse = paths['/Voyage/CompareOverView/{voyageId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Voyage/ConsecutivesUpdate
 */
export type PutvoyageconsecutivesupdateResponse = paths['/Voyage/ConsecutivesUpdate']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage/ConsecutivesUpdate
 */
export type PutvoyageconsecutivesupdateBody = paths['/Voyage/ConsecutivesUpdate']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/Calculate
 */
export type PostvoyagecalculateResponse = paths['/Voyage/Calculate']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/Calculate
 */
export type PostvoyagecalculateBody = paths['/Voyage/Calculate']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/Calculate/NoRecalDistance
 */
export type PostvoyagecalculatenorecaldistanceResponse = paths['/Voyage/Calculate/NoRecalDistance']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/Calculate/NoRecalDistance
 */
export type PostvoyagecalculatenorecaldistanceBody = paths['/Voyage/Calculate/NoRecalDistance']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/itinerary/{id}
 */
export type GetvoyageitineraryResponse = paths['/Voyage/itinerary/{id}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/{voyageId}/EstimateLinks
 */
export type GetvoyageestimatelinksResponse = paths['/Voyage/{voyageId}/EstimateLinks']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/{voyageId}/EstimateLinks/{estimateId}
 */
export type PostvoyageestimatelinksResponse = paths['/Voyage/{voyageId}/EstimateLinks/{estimateId}']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/EstimateLinks/{estimateId}
 */
export type PostvoyageestimatelinksBody = paths['/Voyage/{voyageId}/EstimateLinks/{estimateId}']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary
 */
export type PutvoyageestimatelinksmarkasprimaryResponse = paths['/Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary
 */
export type PutvoyageestimatelinksmarkasprimaryBody = paths['/Voyage/{voyageId}/EstimateLinks/{estimateId}/MarkAsPrimary']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/draft-estimate
 */
export type GetvoyagedraftestimateResponse = paths['/Voyage/{voyageId}/draft-estimate']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/{voyageId}/itineraries
 */
export type GetvoyageitinerariesResponse = paths['/Voyage/{voyageId}/itineraries']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /itinerary/{itineraryId}/SyncToDaDesk
 */
export type PutitinerarysynctodadeskResponse = paths['/itinerary/{itineraryId}/SyncToDaDesk']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /itinerary/{itineraryId}/SyncToDaDesk
 */
export type PutitinerarysynctodadeskBody = paths['/itinerary/{itineraryId}/SyncToDaDesk']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}
 */
export type PutitineraryunsyncfromdadeskResponse = paths['/itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}
 */
export type PutitineraryunsyncfromdadeskBody = paths['/itinerary/{itineraryId}/UnsyncFromDaDesk/{interfaceUniqueReference}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/itinerary/{itineraryId}/SyncActivities
 */
export type PostvoyageitinerarysyncactivitiesResponse = paths['/Voyage/itinerary/{itineraryId}/SyncActivities']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/itinerary/{itineraryId}/SyncActivities
 */
export type PostvoyageitinerarysyncactivitiesBody = paths['/Voyage/itinerary/{itineraryId}/SyncActivities']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/itinerary/{itineraryId}/ApplyDefault
 */
export type PostvoyageitineraryapplydefaultResponse = paths['/Voyage/itinerary/{itineraryId}/ApplyDefault']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/itinerary/{itineraryId}/ApplyDefault
 */
export type PostvoyageitineraryapplydefaultBody = paths['/Voyage/itinerary/{itineraryId}/ApplyDefault']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/itinerary/{itineraryId}/receivalEvents
 */
export type PostvoyageitineraryreceivaleventsResponse = paths['/Voyage/itinerary/{itineraryId}/receivalEvents']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/itinerary/{itineraryId}/receivalEvents
 */
export type PostvoyageitineraryreceivaleventsBody = paths['/Voyage/itinerary/{itineraryId}/receivalEvents']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/{voyageId}/BunkerLots
 */
export type PostvoyagebunkerlotsResponse = paths['/Voyage/{voyageId}/BunkerLots']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/BunkerLots
 */
export type PostvoyagebunkerlotsBody = paths['/Voyage/{voyageId}/BunkerLots']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/ProfitAndLosses
 */
export type GetvoyageprofitandlossesResponse = paths['/Voyage/{voyageId}/ProfitAndLosses']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/{voyageId}/CurrentBunkerLots
 */
export type PostvoyagecurrentbunkerlotsResponse = paths['/Voyage/{voyageId}/CurrentBunkerLots']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/CurrentBunkerLots
 */
export type PostvoyagecurrentbunkerlotsBody = paths['/Voyage/{voyageId}/CurrentBunkerLots']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/bunker-overview
 */
export type GetvoyagebunkeroverviewResponse = paths['/Voyage/{voyageId}/bunker-overview']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/bunker-order-detail/{bunkerOderId}
 */
export type GetvoyagebunkerorderdetailResponse = paths['/Voyage/bunker-order-detail/{bunkerOderId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail
 */
export type PostvoyagebunkerorderdetailsendemailResponse = paths['/Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail
 */
export type PostvoyagebunkerorderdetailsendemailBody = paths['/Voyage/bunker-order-detail/{bunkerOrderId}/sendEmail']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/bunker-order
 */
export type PostvoyagebunkerorderResponse = paths['/Voyage/bunker-order']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/bunker-order
 */
export type PostvoyagebunkerorderBody = paths['/Voyage/bunker-order']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Voyage/bunker-order/calculate-costs
 */
export type PostvoyagebunkerordercalculatecostsResponse = paths['/Voyage/bunker-order/calculate-costs']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/bunker-order/calculate-costs
 */
export type PostvoyagebunkerordercalculatecostsBody = paths['/Voyage/bunker-order/calculate-costs']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/bunker-lot-detail/{bunkerLotId}
 */
export type GetvoyagebunkerlotdetailResponse = paths['/Voyage/bunker-lot-detail/{bunkerLotId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}
 */
export type GetvoyageitinerarybunkerorderdetailResponse = paths['/Voyage/itinerary/{itineraryId}/bunker-order-detail/{bunkerOderId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for DELETE /Voyage/bunker-order/{id}
 */
export type DeletevoyagebunkerorderResponse = paths['/Voyage/bunker-order/{id}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/bunker-order/approve-invoices
 */
export type PostvoyagebunkerorderapproveinvoicesResponse = paths['/Voyage/bunker-order/approve-invoices']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/bunker-order/approve-invoices
 */
export type PostvoyagebunkerorderapproveinvoicesBody = paths['/Voyage/bunker-order/approve-invoices']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/ShipmentRelationships
 */
export type GetvoyageshipmentrelationshipsResponse = paths['/Voyage/{voyageId}/ShipmentRelationships']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Voyage/GetSuggestedVoyageNumber/{vesselId}
 */
export type GetvoyagegetsuggestedvoyagenumberResponse = paths['/Voyage/GetSuggestedVoyageNumber/{vesselId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for DELETE /Voyage/{id}/clean-reported-data
 */
export type DeletevoyagecleanreporteddataResponse = paths['/Voyage/{id}/clean-reported-data']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/{voyageId}/remarks/search
 */
export type PostvoyageremarkssearchResponse = paths['/Voyage/{voyageId}/remarks/search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/remarks/search
 */
export type PostvoyageremarkssearchBody = paths['/Voyage/{voyageId}/remarks/search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Voyage/{voyageId}/remarks/{remarkId}
 */
export type GetvoyageremarksResponse = paths['/Voyage/{voyageId}/remarks/{remarkId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Voyage/{voyageId}/remarks/{remarkId}
 */
export type PutvoyageremarksResponse = paths['/Voyage/{voyageId}/remarks/{remarkId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Voyage/{voyageId}/remarks/{remarkId}
 */
export type PutvoyageremarksBody = paths['/Voyage/{voyageId}/remarks/{remarkId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for DELETE /Voyage/{voyageId}/remarks/{remarkId}
 */
export type DeletevoyageremarksResponse = paths['/Voyage/{voyageId}/remarks/{remarkId}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Voyage/{voyageId}/remarks
 */
export type PostvoyageremarksResponse = paths['/Voyage/{voyageId}/remarks']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Voyage/{voyageId}/remarks
 */
export type PostvoyageremarksBody = paths['/Voyage/{voyageId}/remarks']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
