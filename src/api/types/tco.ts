/**
 * Tco Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BusinessPartnerDto from OpenAPI components.schemas
 */
export type BusinessPartnerDto = {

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

  registrationNumber?: string;

  partnerName: string;

  partnerShortName?: string;

  partnerCode?: string;

  description?: string;

  taxNumber?: string;

  /** Format: uuid */
  companyTypeId?: string;

  companyType?: CompanyTypeDto;

  externalReference?: string;

  currency?: string;

  companyNo?: string;

  /** Format: int32 */
  updatesCount?: number;

  userAlert?: string;

  web?: string;

  isActive?: boolean;

  isExcludedFromSegment?: boolean;

  isCrew?: boolean;

  isOwner?: boolean;

  isMisc?: boolean;

  isPortServiceSupplier?: boolean;

  isPortTerminalOperator?: boolean;

  privacyBlocked?: boolean;

  isAgent?: boolean;

  isBank?: boolean;

  isBroker?: boolean;

  isBunkerVendor?: boolean;

  isCargoInspector?: boolean;

  isSupplier?: boolean;

  isCharterer?: boolean;

  isReceiver?: boolean;

  contacts?: Array<ContactDto>;
};

/**
 * CompanyTypeDto from OpenAPI components.schemas
 */
export type CompanyTypeDto = {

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

  typeCode?: string;

  typeName?: string;
};

/**
 * ContactDto from OpenAPI components.schemas
 */
export type ContactDto = {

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
  businessPartnerId?: string;

  /** Format: uuid */
  agentId?: string;

  name?: string;

  name2?: string;

  email?: string;

  phone?: string;

  mobilePhone?: string;

  fax?: string;

  address?: string;

  address2?: string;

  cityName?: string;

  postalCode?: string;

  country?: string;

  county?: string;

  countryCode?: string;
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
 * MessageType from OpenAPI components.schemas
 */
export type MessageType = 'Error' | 'Warning';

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

/**
 * TcoCreateDto from OpenAPI components.schemas
 */
export type TcoCreateDto = {

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  assigneeId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  tradeAreaId?: string;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryArea?: string;

  /** Format: date-time */
  estimateReDeliveryDate?: string;

  /** Format: date-time */
  actualReDeliveryDate?: string;

  /** Format: double */
  minPeriod?: number;

  minPeriodUnit?: string;

  /** Format: double */
  maxPeriod?: number;

  maxPeriodUnit?: string;

  /** Format: double */
  duration?: number;

  durationUnit?: string;

  /** Format: double */
  rateInUsds?: number;

  rateUnit?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: date-time */
  cpDate?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  rates?: Array<TimeCharterRateDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  bunkerEntries?: Array<TimeCharterBunkerEntryDto>;

  commissions?: Array<TimeCharterCommissionDto>;
};

/**
 * TcoDto from OpenAPI components.schemas
 */
export type TcoDto = {

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  assigneeId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  tradeAreaId?: string;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryArea?: string;

  /** Format: date-time */
  estimateReDeliveryDate?: string;

  /** Format: date-time */
  actualReDeliveryDate?: string;

  /** Format: double */
  minPeriod?: number;

  minPeriodUnit?: string;

  /** Format: double */
  maxPeriod?: number;

  maxPeriodUnit?: string;

  /** Format: double */
  duration?: number;

  durationUnit?: string;

  /** Format: double */
  rateInUsds?: number;

  rateUnit?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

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

  timeCharterNumber?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  vesselName?: string;

  assigneeName?: string;

  customerName?: string;

  officeInChargeName?: string;

  deliveryPortName?: string;

  deliveryPortCountry?: string;

  reDeliveryPortName?: string;

  reDeliveryPortCountry?: string;

  status?: string;

  rates?: Array<TimeCharterRateDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  bunkerEntries?: Array<TimeCharterBunkerEntryDto>;

  commissions?: Array<TimeCharterCommissionDto>;

  voyages?: Array<TimeCharterVoyageDto>;

  entityType?: string;
};

/**
 * TcoDtoApiResponse from OpenAPI components.schemas
 */
export type TcoDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: TcoDto;
};

/**
 * TcoReducedDto from OpenAPI components.schemas
 */
export type TcoReducedDto = {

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

  timeCharterName?: string;

  timeCharterNumber?: string;

  status?: string;

  vesselName?: string;

  /** Format: int32 */
  vesselImoNumber?: number;

  assigneeName?: string;

  customerName?: string;

  officeInChargeName?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: double */
  rateInUsds?: number;

  rateUnit?: string;

  /** Format: double */
  duration?: number;

  durationUnit?: string;

  deliveryPortName?: string;

  deliveryPortCountry?: string;

  reDeliveryPortName?: string;

  reDeliveryPortCountry?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: date-time */
  estimateReDeliveryDate?: string;

  /** Format: date-time */
  actualReDeliveryDate?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: double */
  grossHireRate?: number;

  remarks?: string;

  rates?: Array<TimeCharterRateDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  entityType?: string;
};

/**
 * TcoReducedDtoPagedResult from OpenAPI components.schemas
 */
export type TcoReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<TcoReducedDto>;
};

/**
 * TcoReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type TcoReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: TcoReducedDtoPagedResult;
};

/**
 * TcoSearchDto from OpenAPI components.schemas
 */
export type TcoSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;

  excludedIds?: Array<string>;
};

/**
 * TcoUpdateDto from OpenAPI components.schemas
 */
export type TcoUpdateDto = {

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  assigneeId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  tradeAreaId?: string;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryArea?: string;

  /** Format: date-time */
  estimateReDeliveryDate?: string;

  /** Format: date-time */
  actualReDeliveryDate?: string;

  /** Format: double */
  minPeriod?: number;

  minPeriodUnit?: string;

  /** Format: double */
  maxPeriod?: number;

  maxPeriodUnit?: string;

  /** Format: double */
  duration?: number;

  durationUnit?: string;

  /** Format: double */
  rateInUsds?: number;

  rateUnit?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: date-time */
  cpDate?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  rates?: Array<TimeCharterRateDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  bunkerEntries?: Array<TimeCharterBunkerEntryDto>;

  commissions?: Array<TimeCharterCommissionDto>;

  status?: string;
};

/**
 * TimeCharterBunkerEntryDto from OpenAPI components.schemas
 */
export type TimeCharterBunkerEntryDto = {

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
  bunkerTypeId?: string;

  bunkerStage?: string;

  paidBy?: string;

  ownedBy?: string;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  pricePerUnit?: number;

  /** Format: double */
  agreedPricePerUnit?: number;

  currencyCode?: string;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: uuid */
  timeCharterId?: string;

  /** Format: uuid */
  estimateId?: string;

  bunkerTypeCode?: string;

  targetInvoice?: TargetInvoiceDto;
};

/**
 * TimeCharterCommissionDto from OpenAPI components.schemas
 */
export type TimeCharterCommissionDto = {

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
  timeCharterId?: string;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerDto;

  commissionablePartnerType?: string;

  paymentMethod?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  /** Format: double */
  baseValue?: number;

  /** Format: double */
  valuePerUnit?: number;

  /** Format: double */
  totalValue?: number;

  /** Format: double */
  totalValueInUsds?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  commissionInvoicingType?: string;

  commisionIncludedInFreightInvoice?: boolean;

  demurageCommissionableType?: string;

  isDemurageComissionable?: boolean;

  demurageCommissionIncludedInFreightInvoice?: boolean;

  targetInvoices?: Array<TargetInvoiceDto>;
};

/**
 * TimeCharterRateDto from OpenAPI components.schemas
 */
export type TimeCharterRateDto = {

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
  indexNumber?: number;

  /** Format: double */
  duration?: number;

  durationUnit?: string;

  /** Format: double */
  rate?: number;

  rateUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  currencyCode?: string;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  usdExchangeRate?: number;

  targetInvoices?: Array<TargetInvoiceDto>;

  /** Format: uuid */
  timeCharterId?: string;
};

/**
 * TimeCharterVoyageDto from OpenAPI components.schemas
 */
export type TimeCharterVoyageDto = {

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
  voyageId?: string;

  voyageNumber?: string;

  code?: string;
};

/**
 * ValidationMessage from OpenAPI components.schemas
 */
export type ValidationMessage = {

  propertyName?: string;

  message?: string;

  type?: MessageType;
};

/**
 * ValidationResult from OpenAPI components.schemas
 */
export type ValidationResult = {

  messages?: Array<ValidationMessage>;

  isValid?: boolean;

  hasWarnings?: boolean;
};

/**
 * ValidationResultApiResponse from OpenAPI components.schemas
 */
export type ValidationResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ValidationResult;
};
