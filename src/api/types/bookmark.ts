/**
 * Bookmark Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

import type { paths, components } from '../api';

/**
 * Response type for GET /Bookmark/GetUserBookmarks
 */
export type GetbookmarkgetuserbookmarksResponse = paths['/Bookmark/GetUserBookmarks']['get'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Query parameters type for GET /Bookmark/GetUserBookmarks
 */
export type GetbookmarkgetuserbookmarksParams = ${pathType}['get'] extends { parameters: infer P } ? P : never;

/**
 * Response type for POST /Bookmark
 */
export type PostbookmarkResponse = paths['/Bookmark']['post'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

/**
 * Request body type for POST /Bookmark
 */
export type PostbookmarkBody = paths['/Bookmark']['post'] extends { requestBody: { content: { 'application/json': infer T } } } ? T : never;

/**
 * Response type for DELETE /Bookmark/{id}
 */
export type DeletebookmarkResponse = paths['/Bookmark/{id}']['delete'] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown;

// Re-export commonly used schema types from components
// You can also use types directly from components.schemas, for example:
// export type { SchemaName } from '../api';
// 
// Or extract specific schema types:
// export type MyDto = components['schemas']['MyDto'];
