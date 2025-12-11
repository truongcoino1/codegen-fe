/**
 * Orderrequest Types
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
 * RequestCrudDto from OpenAPI components.schemas
 */
export type RequestCrudDto = {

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
  emailId?: string;

  email?: RequestEmailDto;

  requestName?: string;

  /** Format: int32 */
  requestNumber?: number;

  status?: string;

  /** Format: uuid */
  counterPartyId?: string;

  /** Format: uuid */
  assigneeId?: string;

  /** Format: uuid */
  coordinatorId?: string;

  /** Format: uuid */
  charteringOfficeId?: string;

  /** Format: uuid */
  bookingOfficeId?: string;

  shipments?: Array<RequestShipmentDto>;
};

/**
 * RequestCrudDtoApiResponse from OpenAPI components.schemas
 */
export type RequestCrudDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: RequestCrudDto;
};

/**
 * RequestEmailDto from OpenAPI components.schemas
 */
export type RequestEmailDto = {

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

  messageId?: string;

  subject?: string;

  fromName?: string;

  fromEmail?: string;

  bodyText?: string;
};

/**
 * RequestPortDto from OpenAPI components.schemas
 */
export type RequestPortDto = {

  /** Format: uuid */
  orderId?: string;

  /** Format: uuid */
  portId?: string;

  reasonForVisit?: string;
};

/**
 * RequestReducedDto from OpenAPI components.schemas
 */
export type RequestReducedDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  emailId?: string;

  requestName?: string;

  /** Format: int32 */
  requestNumber?: number;

  status?: string;

  email?: RequestEmailDto;

  cargoItemsRaw?: string;

  cargoItems?: Array<string>;

  termRaw?: string;

  term?: Array<string>;

  currency?: string;

  /** Format: float */
  freight?: number;

  laycanRaw?: string;

  /** Format: date-time */
  laycanFrom?: string;

  /** Format: date-time */
  laycanTo?: string;

  loadingPortsRaw?: string;

  loadingPorts?: Array<string>;

  dischargingPortsRaw?: string;

  dischargingPorts?: Array<string>;

  ports?: Array<RequestPortDto>;

  terms?: Array<RequestTermDto>;

  /** Format: uuid */
  counterPartyId?: string;

  /** Format: uuid */
  assigneeId?: string;

  /** Format: uuid */
  coordinatorId?: string;

  /** Format: uuid */
  charteringOfficeId?: string;

  /** Format: uuid */
  bookingOfficeId?: string;
};

/**
 * RequestReducedDtoPagedResult from OpenAPI components.schemas
 */
export type RequestReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<RequestReducedDto>;
};

/**
 * RequestReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type RequestReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: RequestReducedDtoPagedResult;
};

/**
 * RequestShipmentDto from OpenAPI components.schemas
 */
export type RequestShipmentDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  shipmentName?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: date-time */
  createdOn?: string;

  /** Format: date-time */
  modifiedOn?: string;

  shipmentCode?: string;

  ports?: Array<RequestShipmentPortDto>;
};

/**
 * RequestShipmentPortDto from OpenAPI components.schemas
 */
export type RequestShipmentPortDto = {

  /** Format: uuid */
  portId?: string;

  reasonForVisit?: string;
};

/**
 * RequestTermDto from OpenAPI components.schemas
 */
export type RequestTermDto = {

  /** Format: uuid */
  orderId?: string;

  /** Format: uuid */
  termId?: string;

  /** Format: double */
  factor?: number;
};
