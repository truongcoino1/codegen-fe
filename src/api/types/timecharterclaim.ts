/**
 * Timecharterclaim Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for GET /TimeCharterClaim/BelongToVoyage/{voyageId}
 */
export type GettimecharterclaimbelongtovoyageResponse = paths['/TimeCharterClaim/BelongToVoyage/{voyageId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /TimeCharterClaim/BelongToVoyage/{voyageId}
 */
export type PuttimecharterclaimbelongtovoyageResponse = paths['/TimeCharterClaim/BelongToVoyage/{voyageId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /TimeCharterClaim/BelongToVoyage/{voyageId}
 */
export type PuttimecharterclaimbelongtovoyageBody = paths['/TimeCharterClaim/BelongToVoyage/{voyageId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}
 */
export type GettimecharterclaimestimatepriceforbunkerplitemResponse = paths['/TimeCharterClaim/EstimatePriceForBunkerPLItem/{plItemId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
