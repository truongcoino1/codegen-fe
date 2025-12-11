/**
 * Quotation Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BooleanApiResponse from OpenAPI components.schemas
 */
export type BooleanApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: boolean;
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
 * EstimateShipmentBelongsToQuotationDto from OpenAPI components.schemas
 */
export type EstimateShipmentBelongsToQuotationDto = {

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
  shipmentId?: string;

  shipmentName?: string;

  shipmentCode?: string;

  /** Format: uuid */
  estimateId?: string;

  estimateName?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

  /** Format: uuid */
  customerId?: string;

  customerName?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightRate?: number;
};

/**
 * QuotationBasicDto from OpenAPI components.schemas
 */
export type QuotationBasicDto = {

  /** Format: uuid */
  id?: string;

  /** Format: int32 */
  quotationNumber?: number;

  quotationCode?: string;

  title?: string;

  description?: string;
};

/**
 * QuotationBasicDtoApiResponse from OpenAPI components.schemas
 */
export type QuotationBasicDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: QuotationBasicDto;
};

/**
 * QuotationCreateDto from OpenAPI components.schemas
 */
export type QuotationCreateDto = {

  title?: string;

  description?: string;
};

/**
 * QuotationDto from OpenAPI components.schemas
 */
export type QuotationDto = {

  /** Format: uuid */
  id?: string;

  /** Format: int32 */
  quotationNumber?: number;

  quotationCode?: string;

  title?: string;

  description?: string;

  estimateShipments?: Array<EstimateShipmentBelongsToQuotationDto>;
};

/**
 * QuotationDtoApiResponse from OpenAPI components.schemas
 */
export type QuotationDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: QuotationDto;
};

/**
 * QuotationReducedDto from OpenAPI components.schemas
 */
export type QuotationReducedDto = {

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

  /** Format: int32 */
  quotationNumber?: number;

  quotationCode?: string;

  title?: string;

  description?: string;
};

/**
 * QuotationReducedDtoPagedResult from OpenAPI components.schemas
 */
export type QuotationReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<QuotationReducedDto>;
};

/**
 * QuotationReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type QuotationReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: QuotationReducedDtoPagedResult;
};

/**
 * QuotationSearchDto from OpenAPI components.schemas
 */
export type QuotationSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * QuotationUpdateDto from OpenAPI components.schemas
 */
export type QuotationUpdateDto = {

  title?: string;

  description?: string;
};

/**
 * QuotationUpdateToEstimateShipmentDto from OpenAPI components.schemas
 */
export type QuotationUpdateToEstimateShipmentDto = {

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  quotationId?: string;
};
