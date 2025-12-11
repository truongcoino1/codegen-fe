/**
 * Orderrequest Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /api/OrderRequest
 */
export type PostapiorderrequestResponse = paths['/api/OrderRequest']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /api/OrderRequest
 */
export type PostapiorderrequestBody = paths['/api/OrderRequest']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /api/OrderRequest/Search
 */
export type PostapiorderrequestsearchResponse = paths['/api/OrderRequest/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /api/OrderRequest/Search
 */
export type PostapiorderrequestsearchBody = paths['/api/OrderRequest/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /api/OrderRequest/{requestId}
 */
export type GetapiorderrequestResponse = paths['/api/OrderRequest/{requestId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
