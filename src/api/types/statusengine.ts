/**
 * Statusengine Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * StatusChangeResponseVM from OpenAPI components.schemas
 */
export type StatusChangeResponseVM = {

  statusTransitionSuccess?: boolean;

  /** Format: date-time */
  modifiedOn?: string;
};

/**
 * StatusChangeResponseVMApiResponse from OpenAPI components.schemas
 */
export type StatusChangeResponseVMApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: StatusChangeResponseVM;
};

/**
 * StatusChangeVM from OpenAPI components.schemas
 */
export type StatusChangeVM = {

  /** Format: uuid */
  entityId?: string;

  targetStatus?: string;
};
