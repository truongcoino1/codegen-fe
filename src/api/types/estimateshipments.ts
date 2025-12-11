/**
 * Estimateshipments Types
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
 * EstimateShipmentDto from OpenAPI components.schemas
 */
export type EstimateShipmentDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  shipmentId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  shipmentName?: string;

  shipmentNumber?: string;

  confirmShipmentNumber?: string;

  shipmentCode?: string;

  isAddedManually?: boolean;

  portCalls?: Array<EstimateShipmentPortCallDto>;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInChargeName?: string;

  assigneeId?: string;

  assigneeName?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

  /** Format: uuid */
  quotationId?: string;

  /** Format: uuid */
  customerId?: string;

  customerName?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  cargoOptionInPercents?: number;

  cargoOptionType?: string;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  demurrageDays?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  /** Format: double */
  despatchDays?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightRate?: number;

  shipmentDescription?: string;

  otherInformation?: string;

  remarks?: string;

  tradeArea?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  colorCode?: string;

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  restrictions?: Array<EstimateShipmentRestrictionDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  status?: string;

  isConfirmed?: boolean;

  /** Format: int32 */
  statusStage?: number;

  coordinator?: string;
};

/**
 * EstimateShipmentDtoPagedResult from OpenAPI components.schemas
 */
export type EstimateShipmentDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<EstimateShipmentDto>;
};

/**
 * EstimateShipmentDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type EstimateShipmentDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EstimateShipmentDtoPagedResult;
};

/**
 * EstimateShipmentPortCallDto from OpenAPI components.schemas
 */
export type EstimateShipmentPortCallDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  portId?: string;

  portName?: string;

  /** Format: uuid */
  portTermId?: string;

  portTermCode?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

  /** Format: double */
  totalPortExpenseInUsds?: number;

  /** Format: double */
  totalCargoHandlingExpenseInUsds?: number;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  /** Format: double */
  cargoOperationRatePerDayInMetricTons?: number;

  /** Format: double */
  cargoOperationTimeInDays?: number;

  cargoOperationTimeUnit?: string;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longtitude?: number;

  /** Format: uuid */
  portAgentId?: string;

  portAgentChoiceType?: string;

  subCompetitiveDA?: boolean;

  berthChoiceType?: string;

  berthDescription?: string;

  isChartererAgent?: boolean;

  isChartererBerth?: boolean;

  /** Format: uuid */
  shipmentPortId?: string;

  timeZone?: string;
};

/**
 * EstimateShipmentRestrictionDto from OpenAPI components.schemas
 */
export type EstimateShipmentRestrictionDto = {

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
  estimateShipmentId?: string;

  /** Format: uuid */
  archetypeId?: string;

  name?: string;

  dataType?: string;

  value?: string;
};

/**
 * ProfitAndLossItemDto from OpenAPI components.schemas
 */
export type ProfitAndLossItemDto = {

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
  laytimeId?: string;

  /** Format: uuid */
  laytimeGroupId?: string;

  /** Format: uuid */
  timeCharterClaimId?: string;

  /** Format: uuid */
  estimateId?: string;

  estimateCode?: string;

  /** Format: uuid */
  voyageId?: string;

  voyageCode?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipmentCode?: string;

  shipmentNumber?: string;

  shipmentName?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartnerName?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  portId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  timeCharterId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  shipmentRestrictionName?: string;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  type?: string;

  plItemName?: string;

  isCommissionable?: boolean;

  /** Format: uuid */
  invoiceTypeId?: string;

  invoiceTypeName?: string;

  /** Format: uuid */
  invoiceId?: string;

  invoiceNo?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  estimateIteneraryItemId?: string;

  iteneraryItemPortName?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  currencyCode?: string;

  /** Format: double */
  baseValue?: number;

  /** Format: double */
  valuePerUnit?: number;

  /** Format: double */
  totalValue?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: double */
  totalValueInUsds?: number;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;

  entityType?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  isExcludedFromPL?: boolean;

  targetInvoiceType?: string;

  /** Format: uuid */
  targetInvoiceId?: string;

  targetInvoiceNo?: string;

  /** Format: uuid */
  targetVoyageId?: string;

  targetInvoiceStatus?: string;

  targetInvoices?: Array<TargetInvoiceDto>;
};

/**
 * TargetInvoiceDto from OpenAPI components.schemas
 */
export type TargetInvoiceDto = {

  targetInvoiceType?: string;

  /** Format: uuid */
  targetInvoiceId?: string;

  targetInvoiceNo?: string;

  /** Format: uuid */
  targetVoyageId?: string;

  targetInvoiceStatus?: string;
};
