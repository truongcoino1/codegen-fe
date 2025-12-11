/**
 * Tco Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Tco
 */
export type PosttcoResponse = paths['/Tco']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Tco
 */
export type PosttcoBody = paths['/Tco']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Tco/Search
 */
export type PosttcosearchResponse = paths['/Tco/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Tco/Search
 */
export type PosttcosearchBody = paths['/Tco/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Tco/{tcoId}
 */
export type GettcoResponse = paths['/Tco/{tcoId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Tco/{tcoId}
 */
export type PuttcoResponse = paths['/Tco/{tcoId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Tco/{tcoId}
 */
export type PuttcoBody = paths['/Tco/{tcoId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Tco/{tcoId}/ConfirmValidation
 */
export type PuttcoconfirmvalidationResponse = paths['/Tco/{tcoId}/ConfirmValidation']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Tco/{tcoId}/ConfirmValidation
 */
export type PuttcoconfirmvalidationBody = paths['/Tco/{tcoId}/ConfirmValidation']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Tco/{tcoId}/Confirmation
 */
export type PuttcoconfirmationResponse = paths['/Tco/{tcoId}/Confirmation']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Tco/{tcoId}/Confirmation
 */
export type PuttcoconfirmationBody = paths['/Tco/{tcoId}/Confirmation']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Tco/{tcoId}/Completion
 */
export type PuttcocompletionResponse = paths['/Tco/{tcoId}/Completion']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Tco/{tcoId}/Completion
 */
export type PuttcocompletionBody = paths['/Tco/{tcoId}/Completion']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
