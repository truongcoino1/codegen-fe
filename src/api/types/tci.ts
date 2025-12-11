/**
 * Tci Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Tci
 */
export type PosttciResponse = paths['/Tci']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Tci
 */
export type PosttciBody = paths['/Tci']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Tci/Search
 */
export type PosttcisearchResponse = paths['/Tci/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Tci/Search
 */
export type PosttcisearchBody = paths['/Tci/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Tci/{tciId}
 */
export type GettciResponse = paths['/Tci/{tciId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Tci/{tciId}
 */
export type PuttciResponse = paths['/Tci/{tciId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Tci/{tciId}
 */
export type PuttciBody = paths['/Tci/{tciId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
