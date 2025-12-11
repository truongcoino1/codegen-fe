/**
 * Estimates Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Estimates/Seed
 */
export type PostestimatesseedResponse = paths['/Estimates/Seed']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Seed
 */
export type PostestimatesseedBody = paths['/Estimates/Seed']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Search
 */
export type PostestimatessearchResponse = paths['/Estimates/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Search
 */
export type PostestimatessearchBody = paths['/Estimates/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Estimates/{estimateId}
 */
export type GetestimatesResponse = paths['/Estimates/{estimateId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Estimates/{estimateId}/Versions
 */
export type GetestimatesversionsResponse = paths['/Estimates/{estimateId}/Versions']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Estimates/Calculate
 */
export type PostestimatescalculateResponse = paths['/Estimates/Calculate']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate
 */
export type PostestimatescalculateBody = paths['/Estimates/Calculate']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/NoRecalDistance
 */
export type PostestimatescalculatenorecaldistanceResponse = paths['/Estimates/Calculate/NoRecalDistance']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/NoRecalDistance
 */
export type PostestimatescalculatenorecaldistanceBody = paths['/Estimates/Calculate/NoRecalDistance']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/Tco
 */
export type PostestimatescalculatetcoResponse = paths['/Estimates/Calculate/Tco']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/Tco
 */
export type PostestimatescalculatetcoBody = paths['/Estimates/Calculate/Tco']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/Tco/NoRecalDistance
 */
export type PostestimatescalculatetconorecaldistanceResponse = paths['/Estimates/Calculate/Tco/NoRecalDistance']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/Tco/NoRecalDistance
 */
export type PostestimatescalculatetconorecaldistanceBody = paths['/Estimates/Calculate/Tco/NoRecalDistance']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/ShortestRoute
 */
export type PostestimatescalculateshortestrouteResponse = paths['/Estimates/Calculate/ShortestRoute']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/ShortestRoute
 */
export type PostestimatescalculateshortestrouteBody = paths['/Estimates/Calculate/ShortestRoute']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/OptimalRoute
 */
export type PostestimatescalculateoptimalrouteResponse = paths['/Estimates/Calculate/OptimalRoute']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/OptimalRoute
 */
export type PostestimatescalculateoptimalrouteBody = paths['/Estimates/Calculate/OptimalRoute']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/OptimalSpeed
 */
export type PostestimatescalculateoptimalspeedResponse = paths['/Estimates/Calculate/OptimalSpeed']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/OptimalSpeed
 */
export type PostestimatescalculateoptimalspeedBody = paths['/Estimates/Calculate/OptimalSpeed']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/OptimalSpeed/Tce
 */
export type PostestimatescalculateoptimalspeedtceResponse = paths['/Estimates/Calculate/OptimalSpeed/Tce']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/OptimalSpeed/Tce
 */
export type PostestimatescalculateoptimalspeedtceBody = paths['/Estimates/Calculate/OptimalSpeed/Tce']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/OptimalSpeed/Profit
 */
export type PostestimatescalculateoptimalspeedprofitResponse = paths['/Estimates/Calculate/OptimalSpeed/Profit']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/OptimalSpeed/Profit
 */
export type PostestimatescalculateoptimalspeedprofitBody = paths['/Estimates/Calculate/OptimalSpeed/Profit']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/FromDailyPL
 */
export type PostestimatescalculatefromdailyplResponse = paths['/Estimates/Calculate/FromDailyPL']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/FromDailyPL
 */
export type PostestimatescalculatefromdailyplBody = paths['/Estimates/Calculate/FromDailyPL']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/FromTce
 */
export type PostestimatescalculatefromtceResponse = paths['/Estimates/Calculate/FromTce']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/FromTce
 */
export type PostestimatescalculatefromtceBody = paths['/Estimates/Calculate/FromTce']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/FromTotalPL
 */
export type PostestimatescalculatefromtotalplResponse = paths['/Estimates/Calculate/FromTotalPL']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/FromTotalPL
 */
export type PostestimatescalculatefromtotalplBody = paths['/Estimates/Calculate/FromTotalPL']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Calculate/FromVessel
 */
export type PostestimatescalculatefromvesselResponse = paths['/Estimates/Calculate/FromVessel']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Calculate/FromVessel
 */
export type PostestimatescalculatefromvesselBody = paths['/Estimates/Calculate/FromVessel']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Create
 */
export type PostestimatescreateResponse = paths['/Estimates/Create']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Create
 */
export type PostestimatescreateBody = paths['/Estimates/Create']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Duplicate
 */
export type PostestimatesduplicateResponse = paths['/Estimates/Duplicate']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Duplicate
 */
export type PostestimatesduplicateBody = paths['/Estimates/Duplicate']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/Create/Tco
 */
export type PostestimatescreatetcoResponse = paths['/Estimates/Create/Tco']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/Create/Tco
 */
export type PostestimatescreatetcoBody = paths['/Estimates/Create/Tco']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Estimates/{estimateId}/Tco
 */
export type GetestimatestcoResponse = paths['/Estimates/{estimateId}/Tco']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Estimates/GetConsumption
 */
export type GetestimatesgetconsumptionResponse = paths['/Estimates/GetConsumption']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /Estimates/GetConsumption
 */
export type GetestimatesgetconsumptionParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for POST /Estimates/ItineraryRoute
 */
export type PostestimatesitineraryrouteResponse = paths['/Estimates/ItineraryRoute']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/ItineraryRoute
 */
export type PostestimatesitineraryrouteBody = paths['/Estimates/ItineraryRoute']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Estimates/itinerary/{itineraryId}/SyncActivities
 */
export type PostestimatesitinerarysyncactivitiesResponse = paths['/Estimates/itinerary/{itineraryId}/SyncActivities']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Estimates/itinerary/{itineraryId}/SyncActivities
 */
export type PostestimatesitinerarysyncactivitiesBody = paths['/Estimates/itinerary/{itineraryId}/SyncActivities']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Estimates/{estimateId}/CreateVoyageValidation
 */
export type PutestimatescreatevoyagevalidationResponse = paths['/Estimates/{estimateId}/CreateVoyageValidation']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Estimates/{estimateId}/CreateVoyageValidation
 */
export type PutestimatescreatevoyagevalidationBody = paths['/Estimates/{estimateId}/CreateVoyageValidation']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Estimates/OverwriteById/{estimateId}
 */
export type PutestimatesoverwritebyidResponse = paths['/Estimates/OverwriteById/{estimateId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Estimates/OverwriteById/{estimateId}
 */
export type PutestimatesoverwritebyidBody = paths['/Estimates/OverwriteById/{estimateId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
