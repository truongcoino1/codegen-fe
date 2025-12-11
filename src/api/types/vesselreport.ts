/**
 * Vesselreport Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for POST /VesselReport/search
 */
export type PostvesselreportsearchResponse = paths['/VesselReport/search']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /VesselReport/search
 */
export type PostvesselreportsearchBody = paths['/VesselReport/search']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /VesselReport/{id}
 */
export type GetvesselreportResponse = paths['/VesselReport/{id}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /VesselReport/{id}
 */
export type PutvesselreportResponse = paths['/VesselReport/{id}']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/{id}
 */
export type PutvesselreportBody = paths['/VesselReport/{id}']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /VesselReport
 */
export type PostvesselreportResponse = paths['/VesselReport']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /VesselReport
 */
export type PostvesselreportBody = paths['/VesselReport']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /VesselReport/{id}/approve
 */
export type PutvesselreportapproveResponse = paths['/VesselReport/{id}/approve']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/{id}/approve
 */
export type PutvesselreportapproveBody = paths['/VesselReport/{id}/approve']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /VesselReport/{id}/approveWithoutRecalculateVoyage
 */
export type PutvesselreportapprovewithoutrecalculatevoyageResponse = paths['/VesselReport/{id}/approveWithoutRecalculateVoyage']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/{id}/approveWithoutRecalculateVoyage
 */
export type PutvesselreportapprovewithoutrecalculatevoyageBody = paths['/VesselReport/{id}/approveWithoutRecalculateVoyage']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for DELETE /VesselReport/delete
 */
export type DeletevesselreportdeleteResponse = paths['/VesselReport/delete']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for PUT /VesselReport/process-all
 */
export type PutvesselreportprocessallResponse = paths['/VesselReport/process-all']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/process-all
 */
export type PutvesselreportprocessallBody = paths['/VesselReport/process-all']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /VesselReport/draft-process
 */
export type PutvesselreportdraftprocessResponse = paths['/VesselReport/draft-process']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/draft-process
 */
export type PutvesselreportdraftprocessBody = paths['/VesselReport/draft-process']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for PUT /VesselReport/{id}/process
 */
export type PutvesselreportprocessResponse = paths['/VesselReport/{id}/process']['put'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for PUT /VesselReport/{id}/process
 */
export type PutvesselreportprocessBody = paths['/VesselReport/{id}/process']['put'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for POST /VesselReport/ImportWfosVesselReportByVoyageIdV2
 */
export type Postvesselreportimportwfosvesselreportbyvoyageidv2Response = paths['/VesselReport/ImportWfosVesselReportByVoyageIdV2']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /VesselReport/ImportWfosVesselReportByVoyageIdV2
 */
export type Postvesselreportimportwfosvesselreportbyvoyageidv2Body = paths['/VesselReport/ImportWfosVesselReportByVoyageIdV2']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for GET /VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}
 */
export type GetvesselreportsyncwfosvesselreportbyvoyageidResponse = paths['/VesselReport/SyncWfosVesselReportByVoyageId/{voyageId}']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Response type for GET /VesselReport/timezone
 */
export type GetvesselreporttimezoneResponse = paths['/VesselReport/timezone']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /VesselReport/timezone
 */
export type GetvesselreporttimezoneParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
