/**
 * Bookmark Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BookmarkCreateDto from OpenAPI components.schemas
 */
export type BookmarkCreateDto = {

  name?: string;

  url?: string;
};

/**
 * BookmarkDto from OpenAPI components.schemas
 */
export type BookmarkDto = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  name?: string;

  url?: string;
};

/**
 * BookmarkDtoApiResponse from OpenAPI components.schemas
 */
export type BookmarkDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: BookmarkDto;
};

/**
 * BookmarkDtoListApiResponse from OpenAPI components.schemas
 */
export type BookmarkDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<BookmarkDto>;
};

/**
 * BooleanApiResponse from OpenAPI components.schemas
 */
export type BooleanApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: boolean;
};
