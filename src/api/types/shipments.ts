/**
 * Shipments Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Shipments
 */
export type PostshipmentsResponse = paths['/Shipments']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Shipments
 */
export type PostshipmentsBody = paths['/Shipments']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Shipments/{shipmentId}
 */
export type GetshipmentsResponse = paths['/Shipments/{shipmentId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Shipments/{shipmentId}
 */
export type PutshipmentsResponse = paths['/Shipments/{shipmentId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Shipments/{shipmentId}
 */
export type PutshipmentsBody = paths['/Shipments/{shipmentId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for DELETE /Shipments/{shipmentId}
 */
export type DeleteshipmentsResponse = paths['/Shipments/{shipmentId}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /Shipments/requestId
 */
export type GetshipmentsrequestidResponse = paths['/Shipments/requestId']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /Shipments/requestId
 */
export type GetshipmentsrequestidParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for GET /Shipments/emailId
 */
export type GetshipmentsemailidResponse = paths['/Shipments/emailId']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /Shipments/emailId
 */
export type GetshipmentsemailidParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for POST /Shipments/SearchOld
 */
export type PostshipmentssearcholdResponse = paths['/Shipments/SearchOld']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Shipments/SearchOld
 */
export type PostshipmentssearcholdBody = paths['/Shipments/SearchOld']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Shipments/Search
 */
export type PostshipmentssearchResponse = paths['/Shipments/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Shipments/Search
 */
export type PostshipmentssearchBody = paths['/Shipments/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Shipments/{shipmentId}/Restrictions/Search
 */
export type PostshipmentsrestrictionssearchResponse = paths['/Shipments/{shipmentId}/Restrictions/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Shipments/{shipmentId}/Restrictions/Search
 */
export type PostshipmentsrestrictionssearchBody = paths['/Shipments/{shipmentId}/Restrictions/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Shipments/{shipmentId}/ConfirmValidation
 */
export type PutshipmentsconfirmvalidationResponse = paths['/Shipments/{shipmentId}/ConfirmValidation']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Shipments/{shipmentId}/ConfirmValidation
 */
export type PutshipmentsconfirmvalidationBody = paths['/Shipments/{shipmentId}/ConfirmValidation']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Shipments/{shipmentId}/Confirmation
 */
export type PutshipmentsconfirmationResponse = paths['/Shipments/{shipmentId}/Confirmation']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Shipments/{shipmentId}/Confirmation
 */
export type PutshipmentsconfirmationBody = paths['/Shipments/{shipmentId}/Confirmation']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Shipments/{shipmentId}/Completion
 */
export type PutshipmentscompletionResponse = paths['/Shipments/{shipmentId}/Completion']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Shipments/{shipmentId}/Completion
 */
export type PutshipmentscompletionBody = paths['/Shipments/{shipmentId}/Completion']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Shipments/{shipmentId}/StatusCorrection
 */
export type PutshipmentsstatuscorrectionResponse = paths['/Shipments/{shipmentId}/StatusCorrection']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Shipments/{shipmentId}/StatusCorrection
 */
export type PutshipmentsstatuscorrectionBody = paths['/Shipments/{shipmentId}/StatusCorrection']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /Shipments/{shipmentId}/SendReportEmail
 */
export type PostshipmentssendreportemailResponse = paths['/Shipments/{shipmentId}/SendReportEmail']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Shipments/{shipmentId}/SendReportEmail
 */
export type PostshipmentssendreportemailBody = paths['/Shipments/{shipmentId}/SendReportEmail']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
