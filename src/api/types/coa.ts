/**
 * Coa Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Coa
 */
export type PostcoaResponse = paths['/Coa']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Coa
 */
export type PostcoaBody = paths['/Coa']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Coa/{coaId}
 */
export type GetcoaResponse = paths['/Coa/{coaId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Coa/{coaId}
 */
export type PutcoaResponse = paths['/Coa/{coaId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Coa/{coaId}
 */
export type PutcoaBody = paths['/Coa/{coaId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for DELETE /Coa/{coaId}
 */
export type DeletecoaResponse = paths['/Coa/{coaId}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Coa/Search
 */
export type PostcoasearchResponse = paths['/Coa/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Coa/Search
 */
export type PostcoasearchBody = paths['/Coa/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
