/**
 * Coa Types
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
 * CoaCreateDto from OpenAPI components.schemas
 */
export type CoaCreateDto = {

  name?: string;

  /** Format: double */
  cpQuantity?: number;

  cpUnit?: string;

  /** Format: double */
  optionPercent?: number;

  optionType?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  baseCpType?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: int32 */
  numberOfConfirmedShipments?: number;

  /** Format: int32 */
  numberOfOptionalShipments?: number;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  remarks?: string;

  /** Format: uuid */
  counterPartyId?: string;

  /** Format: uuid */
  bookingOfficeId: string;

  assigneeId?: string;

  shipmentIds?: Array<string>;
};

/**
 * CoaDto from OpenAPI components.schemas
 */
export type CoaDto = {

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

  coaCode?: string;

  status?: string;

  name?: string;

  /** Format: double */
  cpQuantity?: number;

  cpUnit?: string;

  /** Format: double */
  optionPercent?: number;

  optionType?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  baseCpType?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: int32 */
  numberOfConfirmedShipments?: number;

  /** Format: int32 */
  numberOfOptionalShipments?: number;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  remarks?: string;

  /** Format: uuid */
  counterPartyId?: string;

  counterPartyName?: string;

  /** Format: uuid */
  bookingOfficeId?: string;

  bookingOfficeName?: string;

  assigneeId?: string;

  assigneeName?: string;

  shipments?: Array<ShipmentReducedDto>;
};

/**
 * CoaDtoApiResponse from OpenAPI components.schemas
 */
export type CoaDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: CoaDto;
};

/**
 * CoaDtoPagedResult from OpenAPI components.schemas
 */
export type CoaDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<CoaDto>;
};

/**
 * CoaDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type CoaDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: CoaDtoPagedResult;
};

/**
 * CoaSearchDto from OpenAPI components.schemas
 */
export type CoaSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * CoaUpdateDto from OpenAPI components.schemas
 */
export type CoaUpdateDto = {

  name?: string;

  /** Format: double */
  cpQuantity?: number;

  cpUnit?: string;

  /** Format: double */
  optionPercent?: number;

  optionType?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  baseCpType?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: int32 */
  numberOfConfirmedShipments?: number;

  /** Format: int32 */
  numberOfOptionalShipments?: number;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  remarks?: string;

  /** Format: uuid */
  counterPartyId?: string;

  /** Format: uuid */
  bookingOfficeId: string;

  assigneeId?: string;

  shipmentIds?: Array<string>;

  status?: string;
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
 * ShipmentReducedDto from OpenAPI components.schemas
 */
export type ShipmentReducedDto = {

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

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  shipmentCode?: string;

  shipmentName?: string;

  shipmentNumber?: string;

  confirmShipmentNumber?: string;

  officeInChargeName?: string;

  assigneeName?: string;

  customerName?: string;

  shipmentTermCode?: string;

  /** Format: double */
  totalCommissionInUsds?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  loadingPort?: Array<string>;

  loadingCountry?: Array<string>;

  dischargingPort?: Array<string>;

  dischargingCountry?: Array<string>;

  tradeArea?: string;

  remarks?: string;

  status?: string;

  previousStatus?: string;

  baseCpType?: string;

  vetting?: string;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: date-time */
  bookingDate?: string;

  secondOffice?: string;

  tradeAreaName?: string;

  assigneeId?: string;
};
