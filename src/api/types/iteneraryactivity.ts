/**
 * Iteneraryactivity Types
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
 * DynamicFilter from OpenAPI components.schemas
 */
export type DynamicFilter = {

  fieldName?: string;

  operator?: string;

  value?: string;

  sort?: string;

  query?: string;
};

/**
 * IteneraryActivityDto from OpenAPI components.schemas
 */
export type IteneraryActivityDto = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  createdByName?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  modifiedByName?: string;

  tenantId?: string;

  isDeleted?: boolean;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  /** Format: uuid */
  estimateIteneraryItemId?: string;

  activityType?: string;

  activityName?: string;

  /** Format: double */
  timeInHours?: number;

  /** Format: double */
  intraDistanceInSeaMiles?: number;

  /** Format: date-time */
  timeStart?: string;

  /** Format: date-time */
  timeEnd?: string;

  entityType?: string;

  /** Format: int32 */
  itemNumber?: number;
};

/**
 * IteneraryActivityDtoPagedResult from OpenAPI components.schemas
 */
export type IteneraryActivityDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<IteneraryActivityDto>;
};

/**
 * IteneraryActivityDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type IteneraryActivityDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: IteneraryActivityDtoPagedResult;
};
