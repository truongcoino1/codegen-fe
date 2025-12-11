/**
 * History Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BaseSearch from OpenAPI components.schemas
 */
export type BaseSearch = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * ChangeLogDto from OpenAPI components.schemas
 */
export type ChangeLogDto = {

  /** Format: uuid */
  id?: string;

  entityType?: string;

  entityId?: string;

  changeContent?: string;

  oldContent?: string;

  /** Format: date-time */
  changeDate?: string;

  changedBy?: string;

  changedByUserName?: string;
};

/**
 * ChangeLogDtoPagedResult from OpenAPI components.schemas
 */
export type ChangeLogDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<ChangeLogDto>;
};

/**
 * ChangeLogDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type ChangeLogDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ChangeLogDtoPagedResult;
};

/**
 * DynamicFilter from OpenAPI components.schemas
 */
export type DynamicFilter = {

  fieldName?: string;

  operator?: string;

  value?: string;

  sort?: string;

  query?: string;
};
