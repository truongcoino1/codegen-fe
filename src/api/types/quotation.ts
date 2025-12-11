/**
 * Quotation Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /Quotation/Search
 */
export type PostquotationsearchResponse = paths['/Quotation/Search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Quotation/Search
 */
export type PostquotationsearchBody = paths['/Quotation/Search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Quotation/{quotationId}
 */
export type GetquotationResponse = paths['/Quotation/{quotationId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /Quotation/{quotationId}
 */
export type PutquotationResponse = paths['/Quotation/{quotationId}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Quotation/{quotationId}
 */
export type PutquotationBody = paths['/Quotation/{quotationId}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /Quotation/EstimateShipment/{estimateShipmentId}
 */
export type GetquotationestimateshipmentResponse = paths['/Quotation/EstimateShipment/{estimateShipmentId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for POST /Quotation/Create
 */
export type PostquotationcreateResponse = paths['/Quotation/Create']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Quotation/Create
 */
export type PostquotationcreateBody = paths['/Quotation/Create']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /Quotation/UpdateQuotationToEstimateShipment
 */
export type PutquotationupdatequotationtoestimateshipmentResponse = paths['/Quotation/UpdateQuotationToEstimateShipment']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /Quotation/UpdateQuotationToEstimateShipment
 */
export type PutquotationupdatequotationtoestimateshipmentBody = paths['/Quotation/UpdateQuotationToEstimateShipment']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
