/**
 * Overwriteshipment Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /OverwriteShipment/OverwriteFromEstimateShipment
 */
export type PostoverwriteshipmentoverwritefromestimateshipmentResponse = paths['/OverwriteShipment/OverwriteFromEstimateShipment']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /OverwriteShipment/OverwriteFromEstimateShipment
 */
export type PostoverwriteshipmentoverwritefromestimateshipmentBody = paths['/OverwriteShipment/OverwriteFromEstimateShipment']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
