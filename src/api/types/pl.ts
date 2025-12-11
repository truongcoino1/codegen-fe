/**
 * Pl Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /PL/SearchPLs
 */
export type PostplsearchplsResponse = paths['/PL/SearchPLs']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /PL/SearchPLs
 */
export type PostplsearchplsBody = paths['/PL/SearchPLs']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /PL/Caculate
 */
export type PostplcaculateResponse = paths['/PL/Caculate']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /PL/Caculate
 */
export type PostplcaculateBody = paths['/PL/Caculate']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /PL/GetPLWithoutCalculate
 */
export type GetplgetplwithoutcalculateResponse = paths['/PL/GetPLWithoutCalculate']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /PL/GetPLWithoutCalculate
 */
export type GetplgetplwithoutcalculateParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for GET /PL/GetProfitAndLossItems
 */
export type GetplgetprofitandlossitemsResponse = paths['/PL/GetProfitAndLossItems']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /PL/GetProfitAndLossItems
 */
export type GetplgetprofitandlossitemsParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for GET /PL/{voyageId}/pl/pdf
 */
export type GetplplpdfResponse = paths['/PL/{voyageId}/pl/pdf']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
