/**
 * Shipments Types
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
 * BioBlendOptionDataStruct from OpenAPI components.schemas
 */
export type BioBlendOptionDataStruct = {

  isBiological?: boolean;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  /** Format: double */
  amountInMetricTons?: number;

  /** Format: double */
  viscosityValue?: number;

  /** Format: double */
  bunkerEValue?: number;

  /** Format: double */
  co2EmissionsFactor?: number;

  /** Format: double */
  ch4EmissionsFactor?: number;

  /** Format: double */
  n2oEmissionsFactor?: number;

  /** Format: double */
  lowerCalorificValue?: number;

  /** Format: double */
  relativeWeightingDensity?: number;

  /** Format: double */
  co2eqWellToTankValue?: number;

  /** Format: double */
  co2eqTankToWakeValue?: number;

  /** Format: double */
  co2eqWellToWakeValue?: number;
};

/**
 * BooleanApiResponse from OpenAPI components.schemas
 */
export type BooleanApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: boolean;
};

/**
 * BunkerOrderReducedDto from OpenAPI components.schemas
 */
export type BunkerOrderReducedDto = {

  /** Format: uuid */
  id?: string;

  orderCode?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  portId?: string;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  status?: string;
};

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
 * ClassSocietyDto from OpenAPI components.schemas
 */
export type ClassSocietyDto = {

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

  code?: string;

  description?: string;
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
 * ConsumptionRateDto from OpenAPI components.schemas
 */
export type ConsumptionRateDto = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  profileId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  consumptionScenario: string;

  speedMode?: string;

  /** Format: double */
  speedInKnots?: number;

  /** Format: double */
  consumptionPerDayInMetricTons: number;

  groupName?: string;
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
 * FreightInvoicePercentageReducedDto from OpenAPI components.schemas
 */
export type FreightInvoicePercentageReducedDto = {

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
  invoiceId?: string;

  invoiceNo?: string;

  type?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: double */
  invoicePercentage?: number;

  /** Format: double */
  amount?: number;

  currency?: string;

  status?: string;

  /** Format: date-time */
  invoiceDate?: string;
};

/**
 * LaytimeDto from OpenAPI components.schemas
 */
export type LaytimeDto = {

  /** Format: uuid */
  id?: string;

  analystId?: string;

  analystFullName?: string;

  invoiceNo?: string;

  status?: string;

  netUsedTimeType?: string;

  reasonForVisit?: string;

  blCode?: string;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  ldRate?: number;

  termCode?: string;

  shipmentTermCode?: string;

  /** Format: date-time */
  timeOfArrival?: string;

  /** Format: double */
  demRatePerDay?: number;

  /** Format: double */
  desRatePerDay?: number;

  /** Format: uuid */
  portId?: string;

  portName?: string;

  timeZone?: string;

  cargo?: string;

  /** Format: double */
  allowedDurationInMinutes?: number;

  /** Format: double */
  usedDurationInMinutes?: number;

  /** Format: double */
  deductionDurationInMinutes?: number;

  /** Format: double */
  balanceDurationInMinutes?: number;

  /** Format: date-time */
  layTimeCommenced?: string;

  /** Format: date-time */
  layTimeCompleted?: string;

  calculationType?: string;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: double */
  originalClaimAmount?: number;

  /** Format: double */
  amountPaidToOwner?: number;

  /** Format: double */
  agreedDemurrage?: number;

  /** Format: double */
  agreedDespatch?: number;

  /** Format: double */
  difference?: number;

  /** Format: double */
  counterPartyQtyUsed?: number;

  /** Format: double */
  counterPartyQtyAllow?: number;

  /** Format: double */
  totalQtyUsed?: number;

  /** Format: double */
  totalQtyAllow?: number;

  differenceReason?: string;

  calculationRemark?: string;

  /** Format: double */
  minimumAllowed?: number;

  /** Format: double */
  graceTime?: number;

  /** Format: date-time */
  laycanFrom?: string;

  /** Format: date-time */
  laycanTo?: string;

  isShowDemurrageStart?: boolean;

  isContinuousLaytime?: boolean;

  isOnceOnAlwaysOnDem?: boolean;

  isIncludeInPAndL?: boolean;

  isHHMMFormat?: boolean;

  isIgnoreWeekends?: boolean;

  isApplyAllocationPercentToRate?: boolean;

  items?: Array<LaytimeItemDto>;
};

/**
 * LaytimeGroupDto from OpenAPI components.schemas
 */
export type LaytimeGroupDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  voyageId?: string;

  status?: string;

  /** Format: uuid */
  analystId?: string;

  analystFullName?: string;

  /** Format: uuid */
  invoiceId?: string;

  /** Format: uuid */
  freightInvoiceId?: string;

  invoiceNo?: string;

  invoiceType?: string;

  invoiceStatus?: string;

  /** Format: uuid */
  counterpartyId?: string;

  counterparty?: string;

  calculationType?: string;

  /** Format: double */
  allowedDurationInMinutes?: number;

  /** Format: double */
  usedDurationInMinutes?: number;

  /** Format: double */
  balanceDurationInMinutes?: number;

  /** Format: double */
  deductionDurationInMinutes?: number;

  /** Format: double */
  graceTimeDurationInMinutes?: number;

  isCopyToAgreed?: boolean;

  /** Format: double */
  agreedAmountInUsd?: number;

  /** Format: double */
  agreedDemurrage?: number;

  /** Format: double */
  agreedDespatch?: number;

  /** Format: double */
  difference?: number;

  differenceReason?: string;

  calculationRemark?: string;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  originalClaimAmount?: number;

  /** Format: double */
  amountPaidToOwner?: number;

  /** Format: double */
  demurrageAmount?: number;

  /** Format: double */
  demRatePerDay?: number;

  /** Format: double */
  desRatePerDay?: number;

  /** Format: double */
  counterpartyUsedQty?: number;

  /** Format: double */
  totalUsedQty?: number;

  shouldApplyAllocationPercentToRate?: boolean;

  items?: Array<LaytimeDto>;

  summary?: LaytimeGroupSummaryDto;

  isEditable?: boolean;
};

/**
 * LaytimeGroupSummaryDto from OpenAPI components.schemas
 */
export type LaytimeGroupSummaryDto = {

  /** Format: double */
  totalAllowedDuration?: number;

  /** Format: double */
  totalUsedDuration?: number;

  /** Format: double */
  totalDeductionDuration?: number;

  /** Format: double */
  totalBalanceDuration?: number;
};

/**
 * LaytimeItemDto from OpenAPI components.schemas
 */
export type LaytimeItemDto = {

  /** Format: uuid */
  id?: string;

  day?: string;

  type?: string;

  itemMetaType?: string;

  /** Format: date-time */
  from?: string;

  /** Format: date-time */
  to?: string;

  /** Format: int32 */
  percentage?: number;

  /** Format: float */
  order?: number;

  /** Format: double */
  duration?: number;

  remark?: string;

  /** Format: double */
  deduction?: number;
};

/**
 * MessageType from OpenAPI components.schemas
 */
export type MessageType = 'Error' | 'Warning';

/**
 * OfficeDto from OpenAPI components.schemas
 */
export type OfficeDto = {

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

  name?: string;

  officeCode?: string;

  description?: string;

  address?: string;

  countryCode?: string;

  phone?: string;

  email?: string;

  officeType?: string;

  /** Format: uuid */
  parentOfficeId?: string;

  tradeAreaDto?: Array<TradeAreaDto>;

  isTradeAreaOffice?: boolean;

  isBookingOffice?: boolean;

  isNonCommercialOffice?: boolean;

  isDefault?: boolean;
};

/**
 * PIClubDto from OpenAPI components.schemas
 */
export type PIClubDto = {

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

  name?: string;

  isIGPIMember?: boolean;
};

/**
 * PortDaInformationDto from OpenAPI components.schemas
 */
export type PortDaInformationDto = {

  /** Format: uuid */
  id?: string;

  interfaceUniqueReference?: string;

  secondaryInterfaceUniqueReference?: string;

  tertiaryInterfaceUniqueReference?: string;

  portFunction?: string;

  portCallRef?: string;

  secondaryPortCallRef?: string;

  tertiaryPortCallRef?: string;

  vesselName?: string;

  voyageId?: string;

  voyageNumber?: string;

  userName?: string;

  portName?: string;

  invoiceIssuerName?: string;

  /** Format: date-time */
  etb?: string;

  /** Format: date-time */
  eta?: string;

  /** Format: date-time */
  etd?: string;
};

/**
 * PortDto from OpenAPI components.schemas
 */
export type PortDto = {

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

  portName: string;

  portNumber?: string;

  unLoCode: string;

  tradeArea: string;

  /** Format: int32 */
  timeZoneOffsetFromUtc: number;

  /** Format: double */
  longtitude: number;

  /** Format: double */
  lattitude: number;

  isEca: boolean;

  /** Format: uuid */
  portAgentId?: string;

  portAgent?: BusinessPartnerDto;

  isCanal: boolean;

  isPassingPoint?: boolean;

  /** Format: double */
  canalDistanceInSeaMiles?: number;

  /** Format: double */
  canalDefaultTransitTimeInDays?: number;

  /** Format: double */
  defaultWaitingTimeInDays?: number;

  /** Format: double */
  canalTollInUsds?: number;

  countryCode?: string;

  /** Format: double */
  area?: number;

  note?: string;

  timeZone?: string;

  timeZoneOffsetDisplay?: string;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaDto;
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
 * ShipmentColumnFilter from OpenAPI components.schemas
 */
export type ShipmentColumnFilter = {

  listShipmentNumber?: Array<string>;

  listShipmentName?: Array<string>;

  listLoadingPort?: Array<string>;

  listOfficeInCharge?: Array<string>;

  listDischargingPort?: Array<string>;

  /** Format: double */
  minCargoQuantity?: number;

  /** Format: double */
  maxCargoQuantity?: number;

  listTradeArea?: Array<string>;

  listCounterParty?: Array<string>;

  listAssignee?: Array<string>;

  listCargoType?: Array<string>;

  listShipmentIDs?: Array<string>;

  remark?: string;

  /** Format: date-time */
  laycanFrom?: string;

  /** Format: date-time */
  laycanTo?: string;

  /** Format: date-time */
  creationDate?: string;
};

/**
 * ShipmentCommissionDto from OpenAPI components.schemas
 */
export type ShipmentCommissionDto = {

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

  businessPartner?: BusinessPartnerDto;

  commissionablePartnerType?: string;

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

  commissionIncludedInLaytimeInvoice?: boolean;

  demurageCommissionableType?: string;

  isDemurageComissionable?: boolean;

  demurageCommissionIncludedInFreightInvoice?: boolean;

  isPartialDeduction?: boolean;
};

/**
 * ShipmentCreateDto from OpenAPI components.schemas
 */
export type ShipmentCreateDto = {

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
  requestId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  billViaCompanyId?: string;

  /** Format: uuid */
  paymentTermId?: string;

  assigneeId?: string;

  shipmentName?: string;

  shipmentType?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  cargoOptionInPercents?: number;

  cargoOptionType?: string;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  shipmentDescription?: string;

  otherInformation?: string;

  remarks?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  tradeArea?: string;

  /** Format: double */
  cpQuantity?: number;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  coordinator?: string;

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  invoiceQuantity?: number;

  billBy?: string;

  /** Format: double */
  nominatedQuantity?: number;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaDto;

  ports?: Array<ShipmentPortDto>;

  commissions?: Array<ShipmentCommissionDto>;

  instructions?: Array<ShipmentInstructionDto>;

  restrictions?: Array<ShipmentRestrictionDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  dimensions?: Array<ShipmentDimensionsDto>;

  quantities?: Array<ShipmentQuantityDto>;

  nominatedShipmentQuantitiesStowageFactorUnit?: string;

  actualShipmentQuantitiesStowageFactorUnit?: string;

  /** Format: double */
  billOfLadingQuantity?: number;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  bunkerAdjustmentFactorRemark?: string;

  /** Format: uuid */
  coaId?: string;

  coaCode?: string;

  portOptions?: Array<ShipmentPortOptionDto>;

  /** Format: date-time */
  cpDate?: string;

  technicalInquiryNumber?: string;

  purchaseNumber?: string;

  customerReference?: string;

  emailMessageId?: string;
};

/**
 * ShipmentDimensionsDto from OpenAPI components.schemas
 */
export type ShipmentDimensionsDto = {

  /** Format: uuid */
  id?: string;

  type?: string;

  /** Format: double */
  value?: number;

  unit?: string;

  remark?: string;
};

/**
 * ShipmentDto from OpenAPI components.schemas
 */
export type ShipmentDto = {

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
  requestId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  billViaCompanyId?: string;

  /** Format: uuid */
  paymentTermId?: string;

  assigneeId?: string;

  shipmentName?: string;

  shipmentType?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  cargoOptionInPercents?: number;

  cargoOptionType?: string;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  shipmentDescription?: string;

  otherInformation?: string;

  remarks?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  tradeArea?: string;

  /** Format: double */
  cpQuantity?: number;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  coordinator?: string;

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  invoiceQuantity?: number;

  billBy?: string;

  /** Format: double */
  nominatedQuantity?: number;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaDto;

  ports?: Array<ShipmentPortDto>;

  commissions?: Array<ShipmentCommissionDto>;

  instructions?: Array<ShipmentInstructionDto>;

  restrictions?: Array<ShipmentRestrictionDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  dimensions?: Array<ShipmentDimensionsDto>;

  quantities?: Array<ShipmentQuantityDto>;

  nominatedShipmentQuantitiesStowageFactorUnit?: string;

  actualShipmentQuantitiesStowageFactorUnit?: string;

  /** Format: double */
  billOfLadingQuantity?: number;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  /** Format: uuid */
  coaId?: string;

  coaCode?: string;

  shipmentNumber?: string;

  confirmShipmentNumber?: string;

  shipmentCode?: string;

  /** Format: double */
  totalCommissionInUsds?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  officeInCharge?: OfficeDto;

  assignee?: UserDto;

  shipmentTerm?: TermDto;

  customer?: BusinessPartnerDto;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageDto;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselDto;

  requestCode?: string;

  sednaIDs?: Array<string>;

  cargoGroup?: string;

  /** Format: double */
  totalPortExpenseInUsds?: number;

  /** Format: double */
  totalCargoHandlingExpenseInUsds?: number;

  status?: string;

  previousStatus?: string;

  /** Format: int32 */
  statusStage?: number;

  isConfirmed?: boolean;

  confirmBy?: string;

  /** Format: date-time */
  confirmDate?: string;

  /** Format: date-time */
  voyageDate?: string;

  /** Format: date-time */
  cpDate?: string;

  /** Format: date-time */
  bookingDate?: string;

  secondOffice?: string;

  charteringPersonInCharge?: string;

  contractOfAffreightmentNumber?: string;

  billViaCompany?: BusinessPartnerDto;

  /** Format: double */
  invoicedFreightAmount?: number;

  freightInvoicePercentages?: Array<FreightInvoicePercentageReducedDto>;

  portOptions?: Array<ShipmentPortOptionDto>;

  technicalInquiryNumber?: string;

  purchaseNumber?: string;

  customerReference?: string;

  emailMessageId?: string;

  bunkerAdjustmentFactorRemark?: string;
};

/**
 * ShipmentDtoApiResponse from OpenAPI components.schemas
 */
export type ShipmentDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ShipmentDto;
};

/**
 * ShipmentDtoListApiResponse from OpenAPI components.schemas
 */
export type ShipmentDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<ShipmentDto>;
};

/**
 * ShipmentFilterBy from OpenAPI components.schemas
 */
export type ShipmentFilterBy = {

  officeInChargeIds?: Array<string>;

  loadingPorts?: Array<string>;

  dischargingPorts?: Array<string>;

  assignee?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: double */
  minCargoQuantity?: number;

  /** Format: double */
  maxCargoQuantity?: number;

  cargoTypes?: Array<string>;

  status?: string;

  counterparty?: string;
};

/**
 * ShipmentInstructionDto from OpenAPI components.schemas
 */
export type ShipmentInstructionDto = {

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

  contactEmail?: string;

  description?: string;

  containPositionUpdates?: boolean;

  containInvoices?: boolean;

  containDocumnentation?: boolean;
};

/**
 * ShipmentPortDto from OpenAPI components.schemas
 */
export type ShipmentPortDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  portId?: string;

  portName?: string;

  /** Format: uuid */
  portTermId?: string;

  portTermCode?: string;

  /** Format: uuid */
  shipmentId?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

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

  /** Format: int32 */
  itemNumber?: number;

  /** Format: double */
  totalPortExpenseInUsds?: number;

  /** Format: double */
  totalCargoHandlingExpenseInUsds?: number;

  /** Format: uuid */
  portAgentId?: string;

  portAgentChoiceType?: string;

  subCompetitiveDA?: boolean;

  berthChoiceType?: string;

  berthDescription?: string;

  isChartererAgent?: boolean;

  isChartererBerth?: boolean;

  timeZone?: string;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: date-time */
  billOfLadingDate?: string;
};

/**
 * ShipmentPortOptionDto from OpenAPI components.schemas
 */
export type ShipmentPortOptionDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  shipmentId?: string;

  /** Format: uuid */
  portId?: string;

  portName?: string;

  /** Format: uuid */
  portTermId?: string;

  portTermCode?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  cargoOperationRatePerDayInMetricTons?: number;

  /** Format: double */
  cargoOperationTimeInDays?: number;

  cargoOperationTimeUnit?: string;

  /** Format: uuid */
  portAgentId?: string;

  berthDescription?: string;

  subCompetitiveDA?: boolean;

  isChartererAgent?: boolean;

  isChartererBerth?: boolean;

  remark?: string;
};

/**
 * ShipmentQuantityDto from OpenAPI components.schemas
 */
export type ShipmentQuantityDto = {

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
  shipmentPortIdForLoading?: string;

  /** Format: uuid */
  shipmentPortIdForDischarging?: string;

  /** Format: uuid */
  portIdForLoading?: string;

  /** Format: uuid */
  portIdForDischarging?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  imoClasses?: string;

  /** Format: double */
  nominatedUnits?: number;

  /** Format: double */
  nominatedWeightInMetricTons?: number;

  /** Format: double */
  nominatedStowageFactorInCbm?: number;

  /** Format: double */
  nominatedVolumeInCbm?: number;

  /** Format: double */
  nominatedFreightTons?: number;

  /** Format: double */
  actualUnits?: number;

  /** Format: double */
  actualWeightInMetricTons?: number;

  /** Format: double */
  actualStowageFactorInCbm?: number;

  /** Format: double */
  actualVolumeInCbm?: number;

  /** Format: double */
  actualFreightTons?: number;

  isBillOfLading?: boolean;

  isCancelled?: boolean;

  remark?: string;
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

/**
 * ShipmentReducedDtoPagedResult from OpenAPI components.schemas
 */
export type ShipmentReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<ShipmentReducedDto>;
};

/**
 * ShipmentReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type ShipmentReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ShipmentReducedDtoPagedResult;
};

/**
 * ShipmentRestrictionDto from OpenAPI components.schemas
 */
export type ShipmentRestrictionDto = {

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
  archetypeId?: string;

  name?: string;

  dataType?: string;

  value?: string;
};

/**
 * ShipmentRestrictionDtoPagedResult from OpenAPI components.schemas
 */
export type ShipmentRestrictionDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<ShipmentRestrictionDto>;
};

/**
 * ShipmentRestrictionDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type ShipmentRestrictionDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ShipmentRestrictionDtoPagedResult;
};

/**
 * ShipmentSearchDto from OpenAPI components.schemas
 */
export type ShipmentSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;

  filterBy?: ShipmentFilterBy;

  filterByColumn?: ShipmentColumnFilter;

  sortByColumn?: SortShipmentByColumn;
};

/**
 * ShipmentSearchNewDto from OpenAPI components.schemas
 */
export type ShipmentSearchNewDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;

  excludedIds?: Array<string>;
};

/**
 * ShipmentUpdateDto from OpenAPI components.schemas
 */
export type ShipmentUpdateDto = {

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
  requestId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  /** Format: uuid */
  customerId?: string;

  /** Format: uuid */
  billViaCompanyId?: string;

  /** Format: uuid */
  paymentTermId?: string;

  assigneeId?: string;

  shipmentName?: string;

  shipmentType?: string;

  cargoType?: string;

  /** Format: double */
  cargoQuantity: number;

  cargoQuantityUnit?: string;

  /** Format: double */
  cargoOptionInPercents?: number;

  cargoOptionType?: string;

  /** Format: double */
  demurrageRatePerDayInUsds?: number;

  /** Format: double */
  despatchRatePerDayInUsds?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  shipmentDescription?: string;

  otherInformation?: string;

  remarks?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  tradeArea?: string;

  /** Format: double */
  cpQuantity?: number;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  coordinator?: string;

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  invoiceQuantity?: number;

  billBy?: string;

  /** Format: double */
  nominatedQuantity?: number;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaDto;

  ports?: Array<ShipmentPortDto>;

  commissions?: Array<ShipmentCommissionDto>;

  instructions?: Array<ShipmentInstructionDto>;

  restrictions?: Array<ShipmentRestrictionDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  dimensions?: Array<ShipmentDimensionsDto>;

  quantities?: Array<ShipmentQuantityDto>;

  nominatedShipmentQuantitiesStowageFactorUnit?: string;

  actualShipmentQuantitiesStowageFactorUnit?: string;

  /** Format: double */
  billOfLadingQuantity?: number;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  bunkerAdjustmentFactorRemark?: string;

  /** Format: uuid */
  coaId?: string;

  coaCode?: string;

  portOptions?: Array<ShipmentPortOptionDto>;

  /** Format: date-time */
  cpDate?: string;

  technicalInquiryNumber?: string;

  purchaseNumber?: string;

  customerReference?: string;

  emailMessageId?: string;

  status?: string;
};

/**
 * ShipyardDto from OpenAPI components.schemas
 */
export type ShipyardDto = {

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

  name?: string;

  country?: string;
};

/**
 * SortShipmentByColumn from OpenAPI components.schemas
 */
export type SortShipmentByColumn = {

  shipmentName?: boolean;

  shipmentNumber?: boolean;

  cargoQuantity?: boolean;

  officeInCharge?: boolean;

  tradeArea?: boolean;

  assignee?: boolean;

  counterParty?: boolean;

  creationDate?: boolean;

  orderBy?: string;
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
 * TermDto from OpenAPI components.schemas
 */
export type TermDto = {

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

  termCode: string;

  termType?: string;

  termName?: string;

  description?: string;

  /** Format: double */
  factor?: number;
};

/**
 * TradeAreaDto from OpenAPI components.schemas
 */
export type TradeAreaDto = {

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

  name?: string;

  abbreviation?: string;

  polygon?: string;

  office?: OfficeDto;
};

/**
 * UserDto from OpenAPI components.schemas
 */
export type UserDto = {

  id?: string;

  fullName?: string;

  userName?: string;

  email?: string;

  phoneNumber?: string;

  department?: string;

  region?: string;

  team?: string;

  isActive?: boolean;

  isDeleted?: boolean;

  /** Format: date-time */
  deletedOn?: string;

  deletedById?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  offices?: Array<OfficeDto>;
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

/**
 * VesselBunkerOnboardDto from OpenAPI components.schemas
 */
export type VesselBunkerOnboardDto = {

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

  bunkerTypeName?: string;

  bunkerTypeCode?: string;

  /** Format: double */
  amountInMetricTons?: number;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  /** Format: double */
  receivedAmountInMetricTons?: number;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  totalPriceInUsds?: number;

  /** Format: date-time */
  dateOfReceival?: string;
};

/**
 * VesselBunkerTypeDto from OpenAPI components.schemas
 */
export type VesselBunkerTypeDto = {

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
  vesselId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerEventType?: string;

  /** Format: int32 */
  priorityNumber?: number;
};

/**
 * VesselContactDto from OpenAPI components.schemas
 */
export type VesselContactDto = {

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
  vesselId?: string;

  type?: string;

  value?: string;

  phoneNetwork?: string;

  phonePrefix?: string;

  isPrimary?: boolean;
};

/**
 * VesselCraneDto from OpenAPI components.schemas
 */
export type VesselCraneDto = {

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

  craneType?: string;

  manufacturer?: string;

  /** Format: double */
  liftingCapacity?: number;

  /** Format: uuid */
  vesselSpecificationId?: string;
};

/**
 * VesselDto from OpenAPI components.schemas
 */
export type VesselDto = {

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

  vesselName: string;

  /** Format: int32 */
  imoNumber?: number;

  vesselCode?: string;

  flag?: string;

  callSign?: string;

  mmsi?: string;

  commercialStatus?: string;

  vesselStatus?: string;

  /** Format: date-time */
  openingDate?: string;

  /** Format: uuid */
  openingPositionPortId?: string;

  openingPositionPort?: PortDto;

  /** Format: uuid */
  shipyardId?: string;

  shipyard?: ShipyardDto;

  /** Format: uuid */
  classSocietyId?: string;

  classSociety?: ClassSocietyDto;

  /** Format: uuid */
  vesselTypeId?: string;

  vesselType?: VesselTypeDto;

  iceClass?: string;

  blockSuez?: boolean;

  blockPanama?: boolean;

  blockKiel?: boolean;

  blockCorinth?: boolean;

  blockTorres?: boolean;

  blockNorthEast?: boolean;

  blockNorthWest?: boolean;

  isAustralianFitted?: boolean;

  isLakesFitted?: boolean;

  isOpenHatchSailing?: boolean;

  isOpenHatchDesign?: boolean;

  hasBowthruster?: boolean;

  vesselContacts?: Array<VesselContactDto>;

  isActive?: boolean;

  bunkersOnboard?: Array<VesselBunkerOnboardDto>;

  bunkerTypes?: Array<VesselBunkerTypeDto>;

  /** Format: uuid */
  consumptionRateProfileId?: string;

  vesselConsumptionRates?: Array<ConsumptionRateDto>;

  vesselSpecification?: VesselSpecificationDto;

  /** Format: uuid */
  vesselOwnerId?: string;

  vesselOwnershipType?: string;

  vesselOwner?: BusinessPartnerDto;

  vesselNameHistories?: Array<VesselNameHistoryDto>;

  vesselFlagHistories?: Array<VesselFlagHistoryDto>;

  vesselOwnerHistories?: Array<VesselOwnerHistoryDto>;

  vesselTechnicalManagerHistories?: Array<VesselTechnicalManagerHistoryDto>;

  /** Format: date-time */
  lastSyncedDate?: string;
};

/**
 * VesselFlagHistoryDto from OpenAPI components.schemas
 */
export type VesselFlagHistoryDto = {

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
  vesselId?: string;

  /** Format: date-time */
  effectiveDate?: string;

  flag?: string;

  callSign?: string;

  mmsi?: string;
};

/**
 * VesselNameHistoryDto from OpenAPI components.schemas
 */
export type VesselNameHistoryDto = {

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
  vesselId?: string;

  /** Format: date-time */
  effectiveDate?: string;

  name?: string;
};

/**
 * VesselOwnerHistoryDto from OpenAPI components.schemas
 */
export type VesselOwnerHistoryDto = {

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
  vesselId?: string;

  /** Format: date-time */
  effectiveDate?: string;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartnerName?: string;

  ownerGroup?: string;

  isBBCCoAssured?: boolean;

  /** Format: uuid */
  piClubId?: string;

  piClub?: PIClubDto;
};

/**
 * VesselSpecificationDto from OpenAPI components.schemas
 */
export type VesselSpecificationDto = {

  /** Format: double */
  hireCostPerDayInUsds?: number;

  /** Format: double */
  dwtSummerInMetricTons?: number;

  /** Format: double */
  dwtWinterInMetricTons?: number;

  /** Format: double */
  baleCapacityInCbm?: number;

  /** Format: double */
  grainCapacityInCbm?: number;

  /** Format: double */
  liftingCapacityInMetricTons?: number;

  isGearless?: boolean;

  /** Format: double */
  containerCapacity?: number;

  /** Format: double */
  grossTonnage?: number;

  /** Format: double */
  panamaGrossTonnage?: number;

  /** Format: double */
  suezGrossTonnage?: number;

  /** Format: double */
  netTonnage?: number;

  /** Format: double */
  lengthOverAll?: number;

  /** Format: double */
  beam?: number;

  /** Format: double */
  depth?: number;

  /** Format: double */
  draftSummer?: number;

  /** Format: double */
  draftWinter?: number;

  auxillaryEngineDescription?: string;

  mainEngineDescription?: string;

  intendedCargoType?: string;

  otherInformation?: string;

  vesselFleet?: string;

  builder?: string;

  cargoGear?: string;

  masterPhoneNo?: string;

  email?: string;

  /** Format: date-time */
  builtYear?: string;

  co2Fitted?: boolean;

  /** Format: uuid */
  portOfRegistryId?: string;

  portOfRegistry?: PortDto;

  disponentOwner?: string;

  ventilation?: string;

  scrubberType?: string;

  hatchType?: string;

  cranes?: Array<VesselCraneDto>;
};

/**
 * VesselTechnicalManagerHistoryDto from OpenAPI components.schemas
 */
export type VesselTechnicalManagerHistoryDto = {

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
  vesselId?: string;

  /** Format: date-time */
  effectiveDate?: string;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartnerName?: string;
};

/**
 * VesselTypeDto from OpenAPI components.schemas
 */
export type VesselTypeDto = {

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

  vesselTypeCode?: string;

  vesselCategory?: string;

  description?: string;

  blockSuez?: boolean;

  /** Format: double */
  canalCostsSuezInUsds?: number;

  blockPanama?: boolean;

  /** Format: double */
  canalCostsPanamaInUsds?: number;

  blockKiel?: boolean;

  /** Format: double */
  canalCostsKielInUsds?: number;

  isOpenHatchDesign?: boolean;

  isGearless?: boolean;

  /** Format: double */
  maxLiftingCapacity?: number;

  /** Format: double */
  lengthOverAll?: number;

  /** Format: double */
  beam?: number;

  /** Format: double */
  depth?: number;

  /** Format: double */
  deadweight?: number;

  /** Format: double */
  baleCapacity?: number;

  /** Format: double */
  draftSummer?: number;
};

/**
 * VoyageBunkerEventDto from OpenAPI components.schemas
 */
export type VoyageBunkerEventDto = {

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

  bunkerTypeCode?: string;

  bunkerEventType?: string;

  /** Format: double */
  totalDistanceInSeaMiles?: number;

  /** Format: double */
  vesselSpeedInKnots?: number;

  /** Format: double */
  weatherFactorInPercents?: number;

  /** Format: double */
  consumptionTimeInDays?: number;

  /** Format: double */
  extraConsumptionTimeInDays?: number;

  /** Format: double */
  totalConsumptionTimeInDays?: number;

  /** Format: double */
  consumptionPerDayInMetricTons?: number;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  amountUponArrivalInMetricTons?: number;

  /** Format: double */
  consumptionAmountInMetricTons?: number;

  /** Format: double */
  receivedAmountInMetricTons?: number;

  /** Format: double */
  amountUponDepartureInMetricTons?: number;

  isEca?: boolean;

  isWeightedPrice?: boolean;

  isLocked?: boolean;

  isReportedByVessel?: boolean;

  /** Format: date-time */
  lastReportedAt?: string;

  /** Format: int32 */
  itemNumber?: number;

  categoryName?: string;

  isMixAvailable?: boolean;

  isMixDisabled?: boolean;

  /** Format: date-time */
  timeStart?: string;

  /** Format: date-time */
  timeEnd?: string;

  timeZone?: string;

  /** Format: uuid */
  bunkerOrderId?: string;

  /** Format: uuid */
  bunkerOrderItemId?: string;

  bunkerOrderCode?: string;

  bunkerOrderItemCode?: string;

  /** Format: uuid */
  bunkerOrderVoyageId?: string;

  /** Format: uuid */
  bunkerOrderIteneraryItemId?: string;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  /** Format: date-time */
  dateOfReceival?: string;

  /** Format: double */
  actualReceivedAmountInMetricTons?: number;

  /** Format: uuid */
  receivalPortId?: string;

  /** Format: double */
  fuelEuFactor?: number;

  /** Format: double */
  fuelEuGhgIntensityReductionValue?: number;

  /** Format: double */
  fuelEuVesselPenaltyValue?: number;

  /** Format: double */
  fuelEuCo2EmissionFactor?: number;

  /** Format: double */
  fuelEuCh4EmissionFactor?: number;

  /** Format: double */
  fuelEuN2oEmissionFactor?: number;

  /** Format: double */
  fuelEuLowerCalorificValue?: number;

  /** Format: double */
  fuelEuRelativeWeightingDensity?: number;

  /** Format: double */
  fuelEuCo2eqWellToTankFactor?: number;

  /** Format: double */
  fuelEuGhgWellToTankEmissionValue?: number;

  /** Format: double */
  fuelEuGhgTankToWakeEmissionValue?: number;

  /** Format: double */
  fuelEuWindAssistanceFactor?: number;

  /** Format: double */
  fuelEuGhgIntensityValue?: number;

  /** Format: double */
  fuelEuComplianceBalanceValue?: number;

  /** Format: double */
  fuelEuTotalEnergyInMegaJoules?: number;

  /** Format: double */
  etsFactor?: number;

  /** Format: double */
  etsPhaseInFactor?: number;

  /** Format: double */
  etsPricePerMetricTonInUsds?: number;

  /** Format: double */
  etsTotalExpenseInUsds?: number;

  /** Format: int32 */
  bunkerLotPriorityNumber?: number;

  /** Format: double */
  totalBunkerExpenseInUsds?: number;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;

  etsEvents?: Array<VoyageEtsEventDto>;
};

/**
 * VoyageDto from OpenAPI components.schemas
 */
export type VoyageDto = {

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

  voyageNumber?: string;

  code?: string;

  remarks?: string;

  status?: string;

  /** Format: uuid */
  estimateId?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselDto;

  /** Format: uuid */
  tcoId?: string;

  /** Format: double */
  speed?: number;

  laytimeGroups?: Array<LaytimeGroupDto>;

  shipments?: Array<ShipmentDto>;

  iteneraryItems?: Array<VoyageIteneraryItemDto>;

  /** Format: uuid */
  operatorId?: string;

  operatorName?: string;

  /** Format: uuid */
  charteringBrokerId?: string;

  /** Format: uuid */
  documentorId?: string;

  documentorName?: string;

  voyagePersonsInCharge?: Array<VoyagePersonInChargeDto>;

  /** Format: date-time */
  commenceDateTime?: string;

  /** Format: date-time */
  completeDateTime?: string;

  operationType?: string;

  /** Format: int32 */
  fixtureNumber?: number;

  /** Format: date-time */
  fixtureDate?: string;

  note?: string;

  /** Format: double */
  weatherFactorInPercents?: number;

  blockSuez?: boolean;

  blockPanama?: boolean;

  blockKiel?: boolean;

  blockCorinth?: boolean;

  blockTorres?: boolean;

  blockNorthEast?: boolean;

  blockNorthWest?: boolean;

  /** Format: double */
  avoidEcaFactor?: number;

  /** Format: double */
  avoidHraFactor?: number;

  /** Format: double */
  avoidIceFactor?: number;

  shouldWaitForLaycan?: boolean;

  shouldUseBackupBunkers?: boolean;

  fuelEuCalculationMethod?: string;
};

/**
 * VoyageEtsEventDto from OpenAPI components.schemas
 */
export type VoyageEtsEventDto = {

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
  bunkerEventId?: string;

  /** Format: double */
  totalConsumptionTimeInDays?: number;

  /** Format: double */
  consumptionPerDayInMetricTons?: number;

  /** Format: double */
  consumptionAmountInMetricTons?: number;

  /** Format: date-time */
  timeOfArrival?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  /** Format: double */
  co2EmissionsFactor?: number;

  /** Format: double */
  totalCo2EmissionsInMetricTons?: number;

  /** Format: double */
  etsFactor?: number;

  /** Format: double */
  phaseInFactor?: number;

  /** Format: double */
  totalEtsEmissionInMetricTons?: number;

  /** Format: double */
  etsPriceInUsds?: number;

  /** Format: double */
  totalEtsExpenseInUsds?: number;

  timeZone?: string;
};

/**
 * VoyageIteneraryItemDto from OpenAPI components.schemas
 */
export type VoyageIteneraryItemDto = {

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

  portCallNote?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  portId?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: uuid */
  estimateShipmentPortCallId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipmentName?: string;

  /** Format: uuid */
  estimateIteneraryItemId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  portName?: string;

  /** Format: uuid */
  portTermId?: string;

  portTermCode?: string;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTermCode?: string;

  /** Format: uuid */
  portDaId?: string;

  portDa?: PortDaInformationDto;

  /** Format: double */
  waitTimeAtPortInDays?: number;

  /** Format: double */
  intraTimeAtPortInDays?: number;

  /** Format: double */
  extraTimeAtPortInDays?: number;

  /** Format: double */
  totalDistanceFromPreviousItemInSeaMiles?: number;

  /** Format: double */
  ecaDistanceInSeaMiles?: number;

  /** Format: double */
  hraDistanceInSeaMiles?: number;

  /** Format: double */
  vesselSpeedInKnots?: number;

  /** Format: double */
  instructedSpeedInKnots?: number;

  /** Format: double */
  timeAtSeaInDays?: number;

  /** Format: double */
  extraTimeAtSeaInDays?: number;

  /** Format: double */
  weatherFactorInPercents?: number;

  /** Format: date-time */
  timeOfArrival?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  /** Format: date-time */
  timeOfBerth?: string;

  /** Format: date-time */
  timeOfUnBerth?: string;

  isCanal?: boolean;

  isPassingPoint?: boolean;

  /** Format: double */
  intraCanalDistanceInSeaMiles?: number;

  isEca?: boolean;

  /** Format: uuid */
  parentItemId?: string;

  isParentItem?: boolean;

  isBallast?: boolean;

  isLocked?: boolean;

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

  /** Format: double */
  totalPortExpenseInUsds?: number;

  /** Format: double */
  totalCargoHandlingExpenseInUsds?: number;

  /** Format: int32 */
  itemNumber?: number;

  /** Format: uuid */
  portAgentId?: string;

  portAgentChoiceType?: string;

  subCompetitiveDA?: boolean;

  berthChoiceType?: string;

  berthDescription?: string;

  isChartererAgent?: boolean;

  isChartererBerth?: boolean;

  countryCode?: string;

  unLoCode?: string;

  timeZone?: string;

  isMainItem?: boolean;

  isVesselArrived?: boolean;

  isDistanceReported?: boolean;

  isVesselDeparted?: boolean;

  isBerthed?: boolean;

  isUnBerthed?: boolean;

  disableAutoSumChildren?: boolean;

  /** Format: double */
  totalTimeAtPortInDays?: number;

  /** Format: double */
  totalTimeAtSeaInDays?: number;

  /** Format: double */
  remainingEcaInSeaMiles?: number;

  /** Format: double */
  remainingDistanceInSeaMiles?: number;

  /** Format: double */
  lastReportedSpeedInKnots?: number;

  /** Format: double */
  remainingSpeedInKnots?: number;

  /** Format: double */
  averageSpeedInKnots?: number;

  /** Format: double */
  remainingWaitTimeAtPortInDays?: number;

  /** Format: double */
  remainingIntraTimeAtPortInDays?: number;

  /** Format: double */
  remainingCargoOperationTimeInDays?: number;

  /** Format: double */
  remainingIntraInInDays?: number;

  /** Format: double */
  remainingIntraOutInDays?: number;

  /** Format: double */
  pilotDistanceInSeaMiles?: number;

  isExcludedByVesselReport?: boolean;

  /** Format: uuid */
  newBunkerOrderId?: string;

  bunkerOrders?: Array<BunkerOrderReducedDto>;

  isCustomPoint?: boolean;

  fixedItemCode?: string;

  children?: Array<VoyageIteneraryItemDto>;

  bunkerEvents?: Array<VoyageBunkerEventDto>;
};

/**
 * VoyagePersonInChargeDto from OpenAPI components.schemas
 */
export type VoyagePersonInChargeDto = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  isDeleted?: boolean;

  /** Format: date-time */
  deletedOn?: string;

  deletedById?: string;

  userId?: string;

  role?: string;

  user?: UserDto;
};
