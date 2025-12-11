/**
 * Worksheet Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /WorkSheet/Search
 */
export type PostworksheetsearchResponse = paths['/WorkSheet/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/Search
 */
export type PostworksheetsearchBody = paths['/WorkSheet/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /WorkSheet/{id}/GetAllWorksheetEstimates
 */
export type GetworksheetgetallworksheetestimatesResponse = paths['/WorkSheet/{id}/GetAllWorksheetEstimates']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /WorkSheet/{id}
 */
export type GetworksheetResponse = paths['/WorkSheet/{id}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /WorkSheet/{id}
 */
export type PutworksheetResponse = paths['/WorkSheet/{id}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /WorkSheet/{id}
 */
export type PutworksheetBody = paths['/WorkSheet/{id}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /WorkSheet/GetWorksheetsByEstimateId
 */
export type PostworksheetgetworksheetsbyestimateidResponse = paths['/WorkSheet/GetWorksheetsByEstimateId']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/GetWorksheetsByEstimateId
 */
export type PostworksheetgetworksheetsbyestimateidBody = paths['/WorkSheet/GetWorksheetsByEstimateId']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /WorkSheet/{id}/CreateWorksheetEstimates
 */
export type PostworksheetcreateworksheetestimatesResponse = paths['/WorkSheet/{id}/CreateWorksheetEstimates']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/{id}/CreateWorksheetEstimates
 */
export type PostworksheetcreateworksheetestimatesBody = paths['/WorkSheet/{id}/CreateWorksheetEstimates']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /WorkSheet/Create
 */
export type PostworksheetcreateResponse = paths['/WorkSheet/Create']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/Create
 */
export type PostworksheetcreateBody = paths['/WorkSheet/Create']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /WorkSheet/{worksheetId}/AddEstimate
 */
export type PostworksheetaddestimateResponse = paths['/WorkSheet/{worksheetId}/AddEstimate']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/{worksheetId}/AddEstimate
 */
export type PostworksheetaddestimateBody = paths['/WorkSheet/{worksheetId}/AddEstimate']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /WorkSheet/ValidateWorkSheetName
 */
export type PostworksheetvalidateworksheetnameResponse = paths['/WorkSheet/ValidateWorkSheetName']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /WorkSheet/ValidateWorkSheetName
 */
export type PostworksheetvalidateworksheetnameBody = paths['/WorkSheet/ValidateWorkSheetName']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
