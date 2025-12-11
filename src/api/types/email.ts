/**
 * Email Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /api/Email/Search
 */
export type PostapiemailsearchResponse = paths['/api/Email/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /api/Email/Search
 */
export type PostapiemailsearchBody = paths['/api/Email/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /api/Email/{id}
 */
export type GetapiemailResponse = paths['/api/Email/{id}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /api/Email/Sedna/{messageId}
 */
export type GetapiemailsednaResponse = paths['/api/Email/Sedna/{messageId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
