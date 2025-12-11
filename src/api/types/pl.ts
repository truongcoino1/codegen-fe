/**
 * Pl Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BaseProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type BaseProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;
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
 * BunkerEventPosition from OpenAPI components.schemas
 */
export type BunkerEventPosition = 'None' | 'OnSea' | 'InPort' | 'OnSeaReport' | 'All';

/**
 * BunkerIsoGradeEntity from OpenAPI components.schemas
 */
export type BunkerIsoGradeEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  code: string;

  bunkerTypeIsoGrades?: Array<BunkerTypesIsoGradesEntity>;
};

/**
 * BunkerLotBaseDto from OpenAPI components.schemas
 */
export type BunkerLotBaseDto = {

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

  consumptionDetails?: Array<BunkerLotConsumptionBaseDto>;

  /** Format: uuid */
  estimateId?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  wfosBunkerLotId?: string;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  remainingAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfReceival?: string;

  isEmpty?: boolean;

  isLifted?: boolean;

  isInitial?: boolean;

  isEca?: boolean;

  /** Format: double */
  initialQuantityInMetricTons?: number;

  /** Format: double */
  endQuantityInMetricTons?: number;

  /** Format: uuid */
  receivalPortId?: string;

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
  co2eqWellToTankFactor?: number;

  /** Format: double */
  co2eqTankToWakeFactor?: number;

  /** Format: double */
  co2eqWellToWakeFactor?: number;

  /** Format: int32 */
  bunkerLotPriorityNumber?: number;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;
};

/**
 * BunkerLotConsumptionBaseDto from OpenAPI components.schemas
 */
export type BunkerLotConsumptionBaseDto = {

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
  estimateBunkerPriceId?: string;

  /** Format: uuid */
  voyageBunkerLotId?: string;

  /** Format: uuid */
  vesselReportId?: string;

  /** Format: double */
  consumedAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfConsumption?: string;

  isEstimated?: boolean;

  isReceived?: boolean;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  portId?: string;

  bunkerEventType?: string;

  /** Format: double */
  reportedRobInMetricTons?: number;

  /** Format: double */
  fuelEuFactor?: number;

  /** Format: double */
  fuelEuGhgIntensityReductionValue?: number;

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
  fuelEuVesselPenaltyValue?: number;

  /** Format: double */
  etsFactor?: number;

  /** Format: double */
  etsPhaseInFactor?: number;

  /** Format: double */
  etsPricePerMetricTonInUsds?: number;

  /** Format: double */
  etsTotalExpenseInUsds?: number;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  consumtionExpenseInUsds?: number;
};

/**
 * BunkerOnboardEntity from OpenAPI components.schemas
 */
export type BunkerOnboardEntity = {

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

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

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
 * BunkerRob from OpenAPI components.schemas
 */
export type BunkerRob = {

  /** Format: uuid */
  itineraryItemId?: string;

  /** Format: uuid */
  bunkerEventId?: string;

  position?: BunkerEventPosition;

  bunkerRobItems?: Array<BunkerRobItem>;
};

/**
 * BunkerRobItem from OpenAPI components.schemas
 */
export type BunkerRobItem = {

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  /** Format: double */
  startingAmount?: number;

  /** Format: double */
  consumptionAmount?: number;

  /** Format: double */
  receivingAmount?: number;

  /** Format: double */
  endingAmount?: number;
};

/**
 * BunkerTypeDetailsEntity from OpenAPI components.schemas
 */
export type BunkerTypeDetailsEntity = {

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

  /** Format: uuid */
  bunkerTypeId: string;

  parameterType: BunkerTypeParameterTypeEnum;

  /** Format: double */
  viscosityMin?: number;

  /** Format: double */
  viscosityMax?: number;

  /** Format: double */
  value?: number;

  bunkerType?: BunkerTypeEntity;
};

/**
 * BunkerTypeEntity from OpenAPI components.schemas
 */
export type BunkerTypeEntity = {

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

  bunkerTypeCode: string;

  bunkerTypeName?: string;

  description?: string;

  category?: string;

  isEca: boolean;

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
  co2eqWellToTankFactor?: number;

  /** Format: double */
  maxSulphurContentInPercent?: number;

  bunkerTypeIsoGrades?: Array<BunkerTypesIsoGradesEntity>;

  bunkerTypeDetails?: Array<BunkerTypeDetailsEntity>;

  isBioBlend?: boolean;

  isBioFuel?: boolean;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;

  bioBlendOptionsJson?: string;
};

/**
 * BunkerTypeParameterTypeEnum from OpenAPI components.schemas
 */
export type BunkerTypeParameterTypeEnum = 'Lcv' | 'Co2Factor' | 'EvalueFossil';

/**
 * BunkerTypesIsoGradesEntity from OpenAPI components.schemas
 */
export type BunkerTypesIsoGradesEntity = {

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

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  isoGradeId?: string;

  bunkerType?: BunkerTypeEntity;

  bunkerIsoGrade?: BunkerIsoGradeEntity;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;

  bioBlendOptionsJson?: string;
};

/**
 * BusinessPartnerEntity from OpenAPI components.schemas
 */
export type BusinessPartnerEntity = {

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

  partnerName: string;

  partnerCode?: string;

  description?: string;

  taxNumber?: string;

  /** Format: uuid */
  companyTypeId?: string;

  companyType?: CompanyTypeEntity;

  externalReference?: string;

  partnerShortName?: string;

  currency?: string;

  companyNo?: string;

  /** Format: int32 */
  updatesCount?: number;

  userAlert?: string;

  web?: string;

  isActive?: boolean;

  isInternal?: boolean;

  isExcludedFromSegment?: boolean;

  registrationNumber?: string;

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

  contacts?: Array<ContactEntity>;

  /** Format: uuid */
  bankDetailId?: string;

  bankDetail?: CompanyBankEntity;
};

/**
 * ClassSocietyEntity from OpenAPI components.schemas
 */
export type ClassSocietyEntity = {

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

  code: string;

  description: string;

  vessels?: Array<VesselEntity>;
};

/**
 * CoaEntity from OpenAPI components.schemas
 */
export type CoaEntity = {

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

  coaCode?: string;

  status?: string;

  assigneeId?: string;

  assignee?: UserEntity;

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

  /** Format: uuid */
  counterPartyId?: string;

  counterParty?: BusinessPartnerEntity;

  /** Format: uuid */
  bookingOfficeId?: string;

  bookingOffice?: OfficeEntity;

  remarks?: string;

  shipments?: Array<ShipmentEntity>;
};

/**
 * CommissionTypeEntity from OpenAPI components.schemas
 */
export type CommissionTypeEntity = {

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

  commissionTypeName?: string;
};

/**
 * CompanyBankEntity from OpenAPI components.schemas
 */
export type CompanyBankEntity = {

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

  companyName: string;

  bankName?: string;

  bankAccount?: string;

  bankCurrency?: string;

  ledgerCode?: string;

  bic?: string;

  businessPartners?: Array<BusinessPartnerEntity>;

  daInvoices?: Array<DaInvoiceEntity>;
};

/**
 * CompanyTypeEntity from OpenAPI components.schemas
 */
export type CompanyTypeEntity = {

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

  typeCode?: string;

  typeName?: string;

  businessPartners?: Array<BusinessPartnerEntity>;
};

/**
 * ConsumptionRateEntity from OpenAPI components.schemas
 */
export type ConsumptionRateEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  /** Format: uuid */
  profileId?: string;

  profile?: ConsumptionRateProfileEntity;

  consumptionScenario: string;

  speedMode?: string;

  /** Format: double */
  speedInKnots?: number;

  /** Format: double */
  consumptionPerDayInMetricTons: number;

  groupName?: string;
};

/**
 * ConsumptionRateProfileEntity from OpenAPI components.schemas
 */
export type ConsumptionRateProfileEntity = {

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

  name?: string;

  description?: string;

  consumptionRates?: Array<ConsumptionRateEntity>;
};

/**
 * ContactEntity from OpenAPI components.schemas
 */
export type ContactEntity = {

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

  contactPersonName?: string;

  role?: string;

  /** Format: uuid */
  businessPartnerId?: string;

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

  businessPartner?: BusinessPartnerEntity;
};

/**
 * DaInvoiceEntity from OpenAPI components.schemas
 */
export type DaInvoiceEntity = {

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

  tenantId?: string;

  invoiceTransactionNo?: string;

  invoiceType?: string;

  invoiceNo?: string;

  /** Format: int32 */
  versionNumber?: number;

  voyageNo?: string;

  /** Format: uuid */
  voyageId?: string;

  referenceNo?: string;

  externalReference?: string;

  accountType?: string;

  status?: string;

  invoiceSource?: string;

  /** Format: date-time */
  invoiceDate?: string;

  personInCharge?: string;

  address1?: string;

  address2?: string;

  addressCity?: string;

  addressCountry?: string;

  addressContactName?: string;

  addressVATNo?: string;

  companyCode?: string;

  /** Format: uuid */
  remittanceCompanyId?: string;

  /** Format: uuid */
  remittanceBankId?: string;

  /** Format: uuid */
  vendorId?: string;

  vendorShortName?: string;

  vendorType?: string;

  vendorNo?: string;

  vendorName?: string;

  vendorExternalReference?: string;

  purchaseOrderNo?: string;

  description?: string;

  currency?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  baseCurrency?: string;

  /** Format: double */
  amountUSD?: number;

  remarks?: string;

  paymentTermCode?: string;

  paymentTermDescription?: string;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  /** Format: date-time */
  dueDate?: string;

  /** Format: date-time */
  postDate?: string;

  postedBy?: string;

  /** Format: int32 */
  updatesCount?: number;

  viaCompany?: string;

  documentNo?: string;

  transactionType?: string;

  billRemarks?: string;

  /** Format: date-time */
  actualDate?: string;

  nonActualProfitAndLossItems?: Array<BaseProfitAndLossItemEntity>;

  items?: Array<InvoiceItemEntity>;

  invoiceTransaction?: InvoiceTransactionEntity;

  voyage?: VoyageEntity;

  payments?: Array<PaymentEntity>;

  profitAndLossItems?: Array<InvoicedProfitAndLossItemEntity>;

  isFullyPaid?: boolean;

  /** Format: date-time */
  lastSyncedDate?: string;

  collectionTracker?: InvoiceCollectionTrackerEntity;

  document?: StorageObjectEntity;

  /** Format: uuid */
  documentId?: string;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  laytimeGroups?: Array<LaytimeGroupEntity>;

  /** Format: uuid */
  billViaId?: string;

  billVia?: BusinessPartnerEntity;

  memo?: string;

  integrationSource?: string;

  cancelReason?: string;

  isDeadFreight?: boolean;

  interfaceUniqueReference?: string;

  invoiceRef?: string;

  /** Format: double */
  paymentAmount?: number;

  /** Format: double */
  paymentAmountUSD?: number;

  needPaymentRef?: string;

  approvalStatus?: string;

  /** Format: date-time */
  approvalDate?: string;

  approvedBy?: string;

  invoiceNo1?: string;

  recipientLetterHead?: string;

  recipientAccountingCurrency?: string;

  vocTermsAndConditions?: string;

  /** Format: uuid */
  companyBankId?: string;

  companyBank?: CompanyBankEntity;

  /** Format: uuid */
  issuerId?: string;

  issuer?: BusinessPartnerEntity;

  isAllocated?: boolean;
};

/**
 * DaInvoiceItemCommentEntity from OpenAPI components.schemas
 */
export type DaInvoiceItemCommentEntity = {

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

  text?: string;

  /** Format: date-time */
  date?: string;

  /** Format: uuid */
  invoiceItemId?: string;

  invoiceItem?: InvoiceItemEntity;
};

/**
 * DaVoucherEntity from OpenAPI components.schemas
 */
export type DaVoucherEntity = {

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

  /** Format: uuid */
  invoiceItemId?: string;

  invoiceItem?: InvoiceItemEntity;

  /** Format: int32 */
  supplierInvoiceNo?: number;

  supplierInvoiceId?: string;

  supplierInvoiceName?: string;

  /** Format: uuid */
  supplierBankId?: string;

  supplierBank?: CompanyBankEntity;

  /** Format: uuid */
  supplierContactId?: string;

  supplierContactDetail?: ContactEntity;

  /** Format: int32 */
  supplierInvoiceAmount?: number;

  /** Format: int32 */
  noOfPages?: number;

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
 * EstimateBunkerEventEntity from OpenAPI components.schemas
 */
export type EstimateBunkerEventEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: int32 */
  itemNumber?: number;

  categoryName?: string;

  isMixAvailable?: boolean;

  isMixDisabled?: boolean;

  isReportedByVessel?: boolean;

  /** Format: date-time */
  lastReportedAt?: string;

  /** Format: date-time */
  timeStart?: string;

  /** Format: date-time */
  timeEnd?: string;

  timeZone?: string;

  /** Format: uuid */
  bunkerOrderId?: string;

  /** Format: uuid */
  bunkerOrderItemId?: string;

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

  bioBlendOptionsJson?: string;

  /** Format: uuid */
  estimateIteneraryItemId?: string;

  estimateIteneraryItem?: EstimateIteneraryItemEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  etsEvents?: Array<EstimateEtsEventEntity>;
};

/**
 * EstimateBunkerPriceConsumptionDetailEntity from OpenAPI components.schemas
 */
export type EstimateBunkerPriceConsumptionDetailEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselReportId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  portId?: string;

  bunkerEventType?: string;

  isEstimated?: boolean;

  isReceived?: boolean;

  /** Format: double */
  reportedRobInMetricTons?: number;

  /** Format: double */
  consumedAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfConsumption?: string;

  /** Format: double */
  fuelEuFactor?: number;

  /** Format: double */
  fuelEuGhgIntensityReductionValue?: number;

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
  fuelEuVesselPenaltyValue?: number;

  /** Format: double */
  etsFactor?: number;

  /** Format: double */
  etsPhaseInFactor?: number;

  /** Format: double */
  etsPricePerMetricTonInUsds?: number;

  /** Format: double */
  etsTotalExpenseInUsds?: number;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  consumtionExpenseInUsds?: number;

  /** Format: uuid */
  estimateBunkerPriceId?: string;

  estimateBunkerPrice?: EstimateBunkerPriceEntity;

  /** Format: uuid */
  vesselReportBunkerConsumptionId?: string;
};

/**
 * EstimateBunkerPriceEntity from OpenAPI components.schemas
 */
export type EstimateBunkerPriceEntity = {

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

  wfosBunkerLotId?: string;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  remainingAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfReceival?: string;

  isEmpty?: boolean;

  isLifted?: boolean;

  isInitial?: boolean;

  isEca?: boolean;

  /** Format: double */
  initialQuantityInMetricTons?: number;

  /** Format: double */
  endQuantityInMetricTons?: number;

  /** Format: uuid */
  receivalPortId?: string;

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
  co2eqWellToTankFactor?: number;

  /** Format: double */
  co2eqTankToWakeFactor?: number;

  /** Format: double */
  co2eqWellToWakeFactor?: number;

  /** Format: int32 */
  bunkerLotPriorityNumber?: number;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;

  bioBlendOptionsJson?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  /** Format: uuid */
  vesselId?: string;

  consumptionDetails?: Array<EstimateBunkerPriceConsumptionDetailEntity>;
};

/**
 * EstimateCrudDto from OpenAPI components.schemas
 */
export type EstimateCrudDto = {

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

  shipments?: Array<EstimateShipmentDto>;

  profitAndLossItemOverwrites?: Array<EstimateProfitAndLossItemOverwriteDto>;

  /** Format: uuid */
  estimateTcoId?: string;

  estimateTco?: EstimateTcoDto;

  estimateTcoBunkerEntries?: Array<TimeCharterBunkerEntryDto>;

  /** Format: uuid */
  originalId?: string;

  profitAndLost?: EstimateProfitAndLostDto;

  estimateCode?: string;

  estimateName?: string;

  purposeForEstimate?: string;

  estimateType?: string;

  /** Format: uuid */
  vesselId?: string;

  vesselImoNumber?: string;

  vesselName?: string;

  tciNumber?: string;

  /** Format: double */
  vesselHireCostPerDayInUsds?: number;

  /** Format: uuid */
  vesselTypeId?: string;

  /** Format: uuid */
  openingPositionPortId?: string;

  openingTimeZone?: string;

  /** Format: date-time */
  openingDate?: string;

  /** Format: uuid */
  repositionPortId?: string;

  repositionTimeZone?: string;

  /** Format: double */
  weatherFactorInPercents?: number;

  worksheetIds?: Array<string>;

  otherInformation?: string;

  remarks?: string;

  /** Format: date-time */
  commenceDate?: string;

  bunkerPrices?: Array<BunkerLotBaseDto>;

  vesselConsumptionRates?: Array<EstimateVesselConsumptionRateDto>;

  iteneraryItems?: Array<EstimateIteneraryItemDto>;

  routingResponses?: Array<RoutingResponseDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  /** Format: double */
  totalRevenueValue?: number;

  /** Format: double */
  totalCostValue?: number;

  calculationNote?: string;

  /** Format: uuid */
  lastDischargePortId?: string;

  subjectedToIceClass?: boolean;

  overWriteValue?: PLDtoOverWriteValue;

  /** Format: double */
  etsPriceInUsds?: number;

  /** Format: double */
  brkCommissionRate?: number;

  /** Format: double */
  addCommissionRate?: number;

  /** Format: double */
  internalCommissionRate?: number;

  /** Format: double */
  increaseSpeedConsumptionInMetricTons?: number;

  /** Format: double */
  increaseCargoOperationConsumptionInMetricTons?: number;

  /** Format: double */
  increaseIdleConsumptionInMetricTons?: number;

  speedWithTceValues?: Array<SpeedWithTCEValue>;

  blockPanama?: boolean;

  blockKiel?: boolean;

  blockSuez?: boolean;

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

  isVoyage?: boolean;

  /** Format: uuid */
  voyageId?: string;

  bunkerRobs?: Array<BunkerRob>;

  voyage?: VoyageReduceDto;

  fuelEuCalculationMethod?: string;

  isLatestVersion?: boolean;

  /** Format: int32 */
  iteneraryItemCounter?: number;

  isCustomPoint?: boolean;

  lockedTceValue?: boolean;

  targetEstimateShipmentIds?: Array<string>;
};

/**
 * EstimateEntity from OpenAPI components.schemas
 */
export type EstimateEntity = {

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

  tenantId?: string;

  /** Format: int32 */
  versionNumber?: number;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  originalId?: string;

  estimateCode?: string;

  estimateName?: string;

  /** Format: uuid */
  openingPositionPortId?: string;

  openingTimeZone?: string;

  /** Format: uuid */
  repositionPortId?: string;

  repositionTimeZone?: string;

  /** Format: date-time */
  openingDate?: string;

  /** Format: double */
  weatherFactorInPercents?: number;

  calculationNote?: string;

  estimateType?: string;

  /** Format: uuid */
  profitAndLostId?: string;

  profitAndLost?: EstimateProfitAndLostEntity;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  vesselTypeId?: string;

  vesselType?: VesselTypeEntity;

  bunkerPrices?: Array<EstimateBunkerPriceEntity>;

  vesselConsumptionRates?: Array<EstimateVesselConsumptionRateEntity>;

  otherInformation?: string;

  remarks?: string;

  shipments?: Array<EstimateShipmentEntity>;

  iteneraryItems?: Array<EstimateIteneraryItemEntity>;

  routingResponses?: Array<RoutingResponseEntity>;

  workSheetEstimate?: Array<WorkSheetEstimateEntity>;

  profitAndLossItems?: Array<EstimateProfitAndLossItemEntity>;

  profitAndLossItemOverwrites?: Array<EstimateProfitAndLossItemOverwriteEntity>;

  voyageLinks?: Array<VoyageEstimateLinkEntity>;

  /** Format: uuid */
  lastDischargePortId?: string;

  subjectedToIceClass?: boolean;

  /** Format: double */
  etsPriceInUsds?: number;

  estimateTco?: EstimateTcoEntity;

  estimateTcoBunkerEntries?: Array<TimeCharterBunkerEntryEntity>;

  /** Format: double */
  increaseSpeedConsumptionInMetricTons?: number;

  /** Format: double */
  increaseCargoOperationConsumptionInMetricTons?: number;

  /** Format: double */
  increaseIdleConsumptionInMetricTons?: number;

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

  isLatestVersion?: boolean;

  /** Format: int32 */
  iteneraryItemCounter?: number;
};

/**
 * EstimateEtsEventEntity from OpenAPI components.schemas
 */
export type EstimateEtsEventEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: uuid */
  bunkerEventId?: string;

  bunkerEvent?: EstimateBunkerEventEntity;
};

/**
 * EstimateIteneraryItemBunkerEventDto from OpenAPI components.schemas
 */
export type EstimateIteneraryItemBunkerEventDto = {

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

  etsEvents?: Array<EtsEventDto>;
};

/**
 * EstimateIteneraryItemDto from OpenAPI components.schemas
 */
export type EstimateIteneraryItemDto = {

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

  children?: Array<EstimateIteneraryItemDto>;

  bunkerEvents?: Array<EstimateIteneraryItemBunkerEventDto>;

  /** Format: uuid */
  voyageIteneraryItemId?: string;
};

/**
 * EstimateIteneraryItemEntity from OpenAPI components.schemas
 */
export type EstimateIteneraryItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: date-time */
  billOfLadingDate?: string;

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

  isEca?: boolean;

  timeZone?: string;

  portCallNote?: string;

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

  /** Format: double */
  totalTimeAtPortInDays?: number;

  /** Format: double */
  totalTimeAtSeaInDays?: number;

  isCanal?: boolean;

  isPassingPoint?: boolean;

  /** Format: double */
  intraCanalDistanceInSeaMiles?: number;

  isParentItem?: boolean;

  /** Format: uuid */
  parentItemId?: string;

  isBallast?: boolean;

  isLocked?: boolean;

  isMainItem?: boolean;

  isVesselArrived?: boolean;

  isDistanceReported?: boolean;

  isVesselDeparted?: boolean;

  isBerthed?: boolean;

  isUnBerthed?: boolean;

  disableAutoSumChildren?: boolean;

  /** Format: double */
  pilotDistanceInSeaMiles?: number;

  isExcludedByVesselReport?: boolean;

  isCustomPoint?: boolean;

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

  fixedItemCode?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  estimateShipmentId?: string;

  estimateShipment?: EstimateShipmentEntity;

  /** Format: uuid */
  estimateShipmentPortCallId?: string;

  estimateShipmentPortCall?: EstimateShipmentPortCallEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  portTermId?: string;

  portTerm?: TermEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

  bunkerEvents?: Array<EstimateBunkerEventEntity>;

  /** Format: uuid */
  voyageIteneraryItemId?: string;
};

/**
 * EstimateProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type EstimateProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;
};

/**
 * EstimateProfitAndLossItemOverwriteDto from OpenAPI components.schemas
 */
export type EstimateProfitAndLossItemOverwriteDto = {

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

  type?: string;

  /** Format: double */
  amountOfUnits?: number;

  /** Format: double */
  valuePerUnit?: number;

  /** Format: uuid */
  bunkerTypeId?: string;
};

/**
 * EstimateProfitAndLossItemOverwriteEntity from OpenAPI components.schemas
 */
export type EstimateProfitAndLossItemOverwriteEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: double */
  amountOfUnits?: number;

  /** Format: double */
  valuePerUnit?: number;

  /** Format: uuid */
  bunkerTypeId?: string;
};

/**
 * EstimateProfitAndLostBunkerConsumptionDto from OpenAPI components.schemas
 */
export type EstimateProfitAndLostBunkerConsumptionDto = {

  /** Format: uuid */
  id?: string;

  bunkerTypeCode?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: double */
  price?: number;

  /** Format: double */
  volumeConsume?: number;

  /** Format: double */
  expense?: number;
};

/**
 * EstimateProfitAndLostBunkerConsumptionEntity from OpenAPI components.schemas
 */
export type EstimateProfitAndLostBunkerConsumptionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  /** Format: uuid */
  estimateProfitAndLostId?: string;

  estimateProfitAndLost?: EstimateProfitAndLostEntity;

  /** Format: double */
  price?: number;

  /** Format: double */
  volumeConsume?: number;

  /** Format: double */
  volumeReceive?: number;

  /** Format: double */
  expense?: number;
};

/**
 * EstimateProfitAndLostDto from OpenAPI components.schemas
 */
export type EstimateProfitAndLostDto = {

  /** Format: uuid */
  id?: string;

  /** Format: double */
  totalProfitValue?: number;

  /** Format: double */
  voyageResultValue?: number;

  /** Format: double */
  netVoyageDaysValue?: number;

  /** Format: double */
  voyageExpenseValue?: number;

  /** Format: double */
  dailyProfitValue?: number;

  /** Format: double */
  tceValue?: number;

  /** Format: double */
  netRevenuesValue?: number;

  /** Format: double */
  freightValue?: number;

  /** Format: double */
  miscRevenuesValue?: number;

  /** Format: double */
  laytimeClaimsValue?: number;

  /** Format: double */
  externalCommissionValue?: number;

  /** Format: double */
  internalCommissionValue?: number;

  /** Format: double */
  canalExpenseValue?: number;

  /** Format: double */
  portExpenseValue?: number;

  /** Format: double */
  cargoExpenseValue?: number;

  /** Format: double */
  miscExpenseValue?: number;

  /** Format: double */
  chartererExpensesValue?: number;

  /** Format: double */
  ownerExpensesValue?: number;

  /** Format: double */
  ownerRebillsValue?: number;

  /** Format: double */
  bunkerExpenseValue?: number;

  /** Format: double */
  emissionExpenseValue?: number;

  /** Format: double */
  emissionCost?: number;

  /** Format: double */
  emissionQuantity?: number;

  /** Format: double */
  vesselExpenseValue?: number;

  /** Format: double */
  vesselCVEValue?: number;

  /** Format: double */
  tcoHireValue?: number;

  /** Format: double */
  tcoMiscRevenueValue?: number;

  /** Format: double */
  tcoCommissionsValue?: number;

  /** Format: double */
  tcoOffHireValue?: number;

  /** Format: double */
  tcoOffHireCVEValue?: number;

  /** Format: double */
  tcocveValue?: number;

  /** Format: double */
  tcoBunkerAdjustmentValue?: number;

  /** Format: double */
  tcoHoldCleaningValue?: number;

  /** Format: double */
  tcoMiscExpenseValue?: number;

  /** Format: double */
  uncategorizedValue?: number;

  /** Format: double */
  vesselHireValue?: number;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  /** Format: double */
  vesselHireCostPerDay?: number;

  /** Format: double */
  vesselOtherExpenseValue?: number;

  /** Format: double */
  seaDays?: number;

  /** Format: double */
  portDays?: number;

  /** Format: double */
  offHireValue?: number;

  /** Format: double */
  offHireBunkerValue?: number;

  /** Format: double */
  fuelEuValue?: number;

  /** Format: double */
  offHireDays?: number;

  /** Format: date-time */
  commenceDate?: string;

  /** Format: date-time */
  completionDate?: string;

  /** Format: uuid */
  estimateId?: string;
};

/**
 * EstimateProfitAndLostDtoApiResponse from OpenAPI components.schemas
 */
export type EstimateProfitAndLostDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EstimateProfitAndLostDto;
};

/**
 * EstimateProfitAndLostEntity from OpenAPI components.schemas
 */
export type EstimateProfitAndLostEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: double */
  totalProfitValue?: number;

  /** Format: double */
  voyageResultValue?: number;

  /** Format: double */
  netVoyageDaysValue?: number;

  /** Format: double */
  voyageExpenseValue?: number;

  /** Format: double */
  dailyProfitValue?: number;

  /** Format: double */
  tceValue?: number;

  /** Format: double */
  netRevenuesValue?: number;

  /** Format: double */
  freightValue?: number;

  /** Format: double */
  miscRevenuesValue?: number;

  /** Format: double */
  laytimeClaimsValue?: number;

  /** Format: double */
  externalCommissionValue?: number;

  /** Format: double */
  internalCommissionValue?: number;

  /** Format: double */
  canalExpenseValue?: number;

  /** Format: double */
  portExpenseValue?: number;

  /** Format: double */
  cargoExpenseValue?: number;

  /** Format: double */
  miscExpenseValue?: number;

  /** Format: double */
  chartererExpensesValue?: number;

  /** Format: double */
  ownerExpensesValue?: number;

  /** Format: double */
  ownerRebillsValue?: number;

  /** Format: double */
  bunkerExpenseValue?: number;

  /** Format: double */
  emissionExpenseValue?: number;

  /** Format: double */
  emissionCost?: number;

  /** Format: double */
  emissionQuantity?: number;

  /** Format: double */
  vesselExpenseValue?: number;

  /** Format: double */
  vesselCVEValue?: number;

  /** Format: double */
  vesselOtherExpensesValue?: number;

  /** Format: double */
  tcoHireValue?: number;

  /** Format: double */
  tcoMiscRevenueValue?: number;

  /** Format: double */
  tcoCommissionsValue?: number;

  /** Format: double */
  tcoOffHireValue?: number;

  /** Format: double */
  tcoOffHireCVEValue?: number;

  /** Format: double */
  tcocveValue?: number;

  /** Format: double */
  tcoBunkerAdjustmentValue?: number;

  /** Format: double */
  tcoHoldCleaningValue?: number;

  /** Format: double */
  tcoMiscExpenseValue?: number;

  /** Format: double */
  uncategorizedValue?: number;

  /** Format: double */
  vesselHireValue?: number;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  /** Format: double */
  vesselHireCostPerDay?: number;

  /** Format: double */
  seaDays?: number;

  /** Format: double */
  portDays?: number;

  /** Format: double */
  offHireDays?: number;

  /** Format: double */
  offHireValue?: number;

  /** Format: double */
  offHireBunkerValue?: number;

  /** Format: double */
  fuelEuValue?: number;

  /** Format: date-time */
  commenceDate?: string;

  /** Format: date-time */
  completionDate?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  bunkerConsumtions?: Array<EstimateProfitAndLostBunkerConsumptionEntity>;
};

/**
 * EstimateShipmentCommissionEntity from OpenAPI components.schemas
 */
export type EstimateShipmentCommissionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  estimateShipment?: EstimateShipmentEntity;

  /** Format: uuid */
  commissionTypeId?: string;

  commissionType?: CommissionTypeEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  commissionablePartnerType?: string;

  commisionPaymentBasis?: string;

  /** Format: double */
  commissionAmount?: number;

  commissionInvoicingType?: string;

  commisionIncludedInFreightInvoice?: boolean;

  demurageCommissionableType?: string;

  isDemurageComissionable?: boolean;

  demurageCommissionIncludedInFreightInvoice?: boolean;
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
 * EstimateShipmentEntity from OpenAPI components.schemas
 */
export type EstimateShipmentEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  shipmentName?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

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
  despatchRatePerDayInUsds?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  shipmentDescription?: string;

  otherInformation?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  remarks?: string;

  /** Format: double */
  cpQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: double */
  invoiceQuantity?: number;

  tradeArea?: string;

  coordinator?: string;

  shipmentType?: string;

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

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  invoiceDueDateTerm?: InvoiceDueDateTermEntity;

  /** Format: date-time */
  cpDate?: string;

  charteringPersonInCharge?: string;

  /** Format: date-time */
  bookingDate?: string;

  contractOfAffreightmentNumber?: string;

  paymentTerm?: PaymentTermEntity;

  /** Format: uuid */
  paymentTermId?: string;

  billBy?: string;

  /** Format: uuid */
  billViaCompanyId?: string;

  billViaCompany?: BusinessPartnerEntity;

  /** Format: double */
  nominatedQuantity?: number;

  /** Format: uuid */
  estimateId?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  quotationId?: string;

  quotation?: QuotationEntity;

  commissions?: Array<EstimateShipmentCommissionEntity>;

  portCalls?: Array<EstimateShipmentPortCallEntity>;

  restrictions?: Array<EstimateShipmentRestrictionEntity>;

  colorCode?: string;

  /** Format: int32 */
  itemNumber?: number;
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
 * EstimateShipmentPortCallEntity from OpenAPI components.schemas
 */
export type EstimateShipmentPortCallEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: date-time */
  billOfLadingDate?: string;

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

  isEca?: boolean;

  timeZone?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  portTermId?: string;

  portTerm?: TermEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

  /** Format: uuid */
  shipmentPortId?: string;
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
 * EstimateShipmentRestrictionEntity from OpenAPI components.schemas
 */
export type EstimateShipmentRestrictionEntity = {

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

  /** Format: uuid */
  estimateShipmentId?: string;

  estimateShipment?: EstimateShipmentEntity;

  /** Format: uuid */
  archetypeId?: string;

  name?: string;

  dataType?: string;

  value?: string;
};

/**
 * EstimateTcoDto from OpenAPI components.schemas
 */
export type EstimateTcoDto = {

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

  /** Format: uuid */
  tcoId?: string;

  /** Format: uuid */
  estimateId?: string;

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

  vesselName?: string;

  assigneeName?: string;

  customerName?: string;

  officeInChargeName?: string;

  deliveryPortName?: string;

  deliveryPortCountry?: string;

  reDeliveryPortName?: string;

  reDeliveryPortCountry?: string;

  rates?: Array<EstimateTcoRateDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  bunkerEntries?: Array<TimeCharterBunkerEntryDto>;

  fuelEuCalculationMethod?: string;

  isLatestVersion?: boolean;
};

/**
 * EstimateTcoEntity from OpenAPI components.schemas
 */
export type EstimateTcoEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryPort?: PortEntity;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryPort?: PortEntity;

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

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  /** Format: uuid */
  tcoId?: string;

  tco?: TcoEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  rates?: Array<EstimateTcoRateEntity>;

  fuelEuCalculationMethod?: string;

  isLatestVersion?: boolean;
};

/**
 * EstimateTcoRateDto from OpenAPI components.schemas
 */
export type EstimateTcoRateDto = {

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

  /** Format: uuid */
  estimateTcoId?: string;
};

/**
 * EstimateTcoRateEntity from OpenAPI components.schemas
 */
export type EstimateTcoRateEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: uuid */
  estimateTcoId?: string;

  estimateTco?: EstimateTcoEntity;
};

/**
 * EstimateVesselConsumptionRateDto from OpenAPI components.schemas
 */
export type EstimateVesselConsumptionRateDto = {

  /** Format: uuid */
  id?: string;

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

  isSelected?: boolean;

  groupName?: string;
};

/**
 * EstimateVesselConsumptionRateEntity from OpenAPI components.schemas
 */
export type EstimateVesselConsumptionRateEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  consumptionScenario: string;

  speedMode?: string;

  /** Format: double */
  speedInKnots?: number;

  /** Format: double */
  consumptionPerDayInMetricTons: number;

  isSelected?: boolean;

  groupName?: string;
};

/**
 * EtsEventDto from OpenAPI components.schemas
 */
export type EtsEventDto = {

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
 * FreightInvoiceEntity from OpenAPI components.schemas
 */
export type FreightInvoiceEntity = {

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

  tenantId?: string;

  invoiceTransactionNo?: string;

  invoiceType?: string;

  invoiceNo?: string;

  /** Format: int32 */
  versionNumber?: number;

  voyageNo?: string;

  /** Format: uuid */
  voyageId?: string;

  referenceNo?: string;

  externalReference?: string;

  accountType?: string;

  status?: string;

  invoiceSource?: string;

  /** Format: date-time */
  invoiceDate?: string;

  personInCharge?: string;

  address1?: string;

  address2?: string;

  addressCity?: string;

  addressCountry?: string;

  addressContactName?: string;

  addressVATNo?: string;

  companyCode?: string;

  /** Format: uuid */
  remittanceCompanyId?: string;

  /** Format: uuid */
  remittanceBankId?: string;

  /** Format: uuid */
  vendorId?: string;

  vendorShortName?: string;

  vendorType?: string;

  vendorNo?: string;

  vendorName?: string;

  vendorExternalReference?: string;

  purchaseOrderNo?: string;

  description?: string;

  currency?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  baseCurrency?: string;

  /** Format: double */
  amountUSD?: number;

  remarks?: string;

  paymentTermCode?: string;

  paymentTermDescription?: string;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  /** Format: date-time */
  dueDate?: string;

  /** Format: date-time */
  postDate?: string;

  postedBy?: string;

  /** Format: int32 */
  updatesCount?: number;

  viaCompany?: string;

  documentNo?: string;

  transactionType?: string;

  billRemarks?: string;

  /** Format: date-time */
  actualDate?: string;

  nonActualProfitAndLossItems?: Array<BaseProfitAndLossItemEntity>;

  items?: Array<InvoiceItemEntity>;

  invoiceTransaction?: InvoiceTransactionEntity;

  voyage?: VoyageEntity;

  payments?: Array<PaymentEntity>;

  profitAndLossItems?: Array<InvoicedProfitAndLossItemEntity>;

  isFullyPaid?: boolean;

  /** Format: date-time */
  lastSyncedDate?: string;

  collectionTracker?: InvoiceCollectionTrackerEntity;

  document?: StorageObjectEntity;

  /** Format: uuid */
  documentId?: string;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  laytimeGroups?: Array<LaytimeGroupEntity>;

  /** Format: uuid */
  billViaId?: string;

  billVia?: BusinessPartnerEntity;

  memo?: string;

  integrationSource?: string;

  cancelReason?: string;

  isDeadFreight?: boolean;

  invoicePercentages?: Array<FreightInvoicePercentageEntity>;
};

/**
 * FreightInvoicePercentageEntity from OpenAPI components.schemas
 */
export type FreightInvoicePercentageEntity = {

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

  shipment?: ShipmentEntity;

  /** Format: uuid */
  shipmentId?: string;

  /** Format: double */
  invoicePercentage?: number;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: FreightInvoiceEntity;
};

/**
 * InvoiceCollectionTrackerEntity from OpenAPI components.schemas
 */
export type InvoiceCollectionTrackerEntity = {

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

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  collectionStatus?: string;

  legalClaimStatus?: string;

  commercialDecision?: string;

  counterparty?: string;

  tradeArea?: string;

  tradeAreaOffice?: string;

  bookingOffice?: string;

  /** Format: date-time */
  billDate?: string;

  writeOffAmount?: string;

  documentationCoordinator?: string;

  /** Format: uuid */
  fdManagerId?: string;

  fdManagerName?: string;

  description?: string;

  shipmentId?: string;

  confirmShipmentNumber?: string;

  /** Format: date-time */
  followUpDate?: string;

  /** Format: date-time */
  paymentExpectedDate?: string;

  /** Format: date-time */
  reminderSentDate?: string;

  followUpMemo?: string;

  charteringCoordinator?: string;

  opsCoordinator?: string;
};

/**
 * InvoiceDueDateTermEntity from OpenAPI components.schemas
 */
export type InvoiceDueDateTermEntity = {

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

  term?: string;

  isDefault?: boolean;

  description?: string;
};

/**
 * InvoiceEntity from OpenAPI components.schemas
 */
export type InvoiceEntity = {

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

  tenantId?: string;

  invoiceTransactionNo?: string;

  invoiceType?: string;

  invoiceNo?: string;

  /** Format: int32 */
  versionNumber?: number;

  voyageNo?: string;

  /** Format: uuid */
  voyageId?: string;

  referenceNo?: string;

  externalReference?: string;

  accountType?: string;

  status?: string;

  invoiceSource?: string;

  /** Format: date-time */
  invoiceDate?: string;

  personInCharge?: string;

  address1?: string;

  address2?: string;

  addressCity?: string;

  addressCountry?: string;

  addressContactName?: string;

  addressVATNo?: string;

  companyCode?: string;

  /** Format: uuid */
  remittanceCompanyId?: string;

  /** Format: uuid */
  remittanceBankId?: string;

  /** Format: uuid */
  vendorId?: string;

  vendorShortName?: string;

  vendorType?: string;

  vendorNo?: string;

  vendorName?: string;

  vendorExternalReference?: string;

  purchaseOrderNo?: string;

  description?: string;

  currency?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  baseCurrency?: string;

  /** Format: double */
  amountUSD?: number;

  remarks?: string;

  paymentTermCode?: string;

  paymentTermDescription?: string;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  /** Format: date-time */
  dueDate?: string;

  /** Format: date-time */
  postDate?: string;

  postedBy?: string;

  /** Format: int32 */
  updatesCount?: number;

  viaCompany?: string;

  documentNo?: string;

  transactionType?: string;

  billRemarks?: string;

  /** Format: date-time */
  actualDate?: string;

  nonActualProfitAndLossItems?: Array<BaseProfitAndLossItemEntity>;

  items?: Array<InvoiceItemEntity>;

  invoiceTransaction?: InvoiceTransactionEntity;

  voyage?: VoyageEntity;

  payments?: Array<PaymentEntity>;

  profitAndLossItems?: Array<InvoicedProfitAndLossItemEntity>;

  isFullyPaid?: boolean;

  /** Format: date-time */
  lastSyncedDate?: string;

  collectionTracker?: InvoiceCollectionTrackerEntity;

  document?: StorageObjectEntity;

  /** Format: uuid */
  documentId?: string;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  laytimeGroups?: Array<LaytimeGroupEntity>;

  /** Format: uuid */
  billViaId?: string;

  billVia?: BusinessPartnerEntity;

  memo?: string;

  integrationSource?: string;

  cancelReason?: string;

  isDeadFreight?: boolean;
};

/**
 * InvoiceItemEntity from OpenAPI components.schemas
 */
export type InvoiceItemEntity = {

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

  plItemType?: string;

  plItemName?: string;

  invoiceSource?: string;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  voyageId?: string;

  voyageNo?: string;

  /** Format: uuid */
  vesselId?: string;

  vesselCode?: string;

  vesselName?: string;

  vendorType?: string;

  vendorShortName?: string;

  /** Format: int32 */
  position?: number;

  description?: string;

  currency?: string;

  /** Format: double */
  price?: number;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountUSD?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  /** Format: int32 */
  portNo?: number;

  /** Format: int32 */
  portCallSequence?: number;

  portName?: string;

  lineOfBusiness?: string;

  remarks?: string;

  companyCode?: string;

  memo?: string;

  taxCode?: string;

  /** Format: double */
  taxRate?: number;

  /** Format: double */
  percentage?: number;

  accountNo?: string;

  isExcludedFromActualPL?: boolean;

  /** Format: uuid */
  shipmentId?: string;

  freightType?: string;

  /** Format: double */
  freightRate?: number;

  /** Format: double */
  baseFreightAmount?: number;

  shipmentNumber?: string;

  /** Format: uuid */
  timeCharterId?: string;

  /** Format: int32 */
  tcHirePosition?: number;

  /** Format: date-time */
  periodFrom?: string;

  /** Format: date-time */
  periodTo?: string;

  /** Format: double */
  duration?: number;

  /** Format: double */
  rate?: number;

  rateUnit?: string;

  /** Format: uuid */
  shipmentCommissionId?: string;

  lineId?: string;

  costItem?: string;

  costItemLabel?: string;

  /** Format: double */
  paymentAmount?: number;

  paymentCurrency?: string;

  isAdvanceExpense?: boolean;

  comments?: Array<DaInvoiceItemCommentEntity>;

  vouchers?: Array<DaVoucherEntity>;

  /** Format: uuid */
  targetInvoiceEntityId?: string;

  targetInvoiceEntityType?: string;

  /** Format: uuid */
  iteneraryItemId?: string;
};

/**
 * InvoiceTransactionEntity from OpenAPI components.schemas
 */
export type InvoiceTransactionEntity = {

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

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  invoiceStatus?: string;

  invoiceTransactionNo?: string;

  transactionType?: string;

  externalReference?: string;

  voyageNo?: string;

  vendorNo?: string;

  vendorName?: string;

  vendorExternalReference?: string;

  billVia?: string;

  billViaExternalReference?: string;

  invoiceNo?: string;

  purchaseOrderNo?: string;

  memo?: string;

  billRemarks?: string;

  paymentTermCode?: string;

  /** Format: date-time */
  invoiceDate?: string;

  /** Format: date-time */
  actualDate?: string;

  /** Format: date-time */
  dueDate?: string;

  currency?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountUSD?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  remarks?: string;

  accountNo?: string;

  billSource?: string;

  documentNo?: string;

  description?: string;

  /** Format: date-time */
  serviceDate?: string;

  invoiceTransactionItems?: Array<InvoiceTransactionItemEntity>;

  payments?: Array<PaymentEntity>;

  isFullyPaid?: boolean;

  /** Format: uuid */
  reverseId?: string;

  integrationSource?: string;
};

/**
 * InvoiceTransactionItemEntity from OpenAPI components.schemas
 */
export type InvoiceTransactionItemEntity = {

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

  /** Format: uuid */
  invoiceTransactionId?: string;

  invoiceTransaction?: InvoiceTransactionEntity;

  /** Format: uuid */
  invoiceItemId?: string;

  invoiceTransactionNo?: string;

  /** Format: int32 */
  itemPosition?: number;

  billSource?: string;

  billCode?: string;

  billSubCode?: string;

  companyCode?: string;

  voyageNo?: string;

  fixtureNo?: string;

  accountNo?: string;

  memo?: string;

  currency?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountUSD?: number;

  taxCode?: string;

  /** Format: double */
  taxRate?: number;

  description?: string;

  /** Format: double */
  rate?: number;

  /** Format: double */
  percentage?: number;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  baseFreightAmount?: number;

  shipmentNumber?: string;

  portName?: string;

  /** Format: int32 */
  portNo?: number;

  paymentItems?: Array<PaymentItemEntity>;

  vesselCode?: string;

  vesselName?: string;

  lineOfBusiness?: string;

  acccountType?: string;

  /** Format: int32 */
  vendorNo?: number;

  freightType?: string;

  /** Format: double */
  freightRate?: number;

  /** Format: int32 */
  portCallSequence?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  /** Format: date-time */
  periodFrom?: string;

  /** Format: date-time */
  periodTo?: string;

  /** Format: uuid */
  iteneraryItemId?: string;
};

/**
 * InvoiceTypeEntity from OpenAPI components.schemas
 */
export type InvoiceTypeEntity = {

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

  name?: string;

  type?: string;

  daDeskCostItem?: string;

  /** Format: int32 */
  accountingNumber?: number;

  /** Format: int32 */
  proformaAccountingNumber?: number;

  /** Format: double */
  defaultValueInUsds?: number;

  /** Format: uuid */
  archetypeId?: string;

  description?: string;

  categoryType?: string;

  isSelectableInShipment?: boolean;

  isSelectableInOffhire?: boolean;

  isSelectableInFreightInvoice?: boolean;

  isSelectableInTcoInvoice?: boolean;

  isSelectableInMiscellaneousInvoice?: boolean;

  isSelectableInLaytimeInvoice?: boolean;

  isSelectableInCommissionInvoice?: boolean;

  isSelectableInTco?: boolean;

  isSelectableInCreditNotes?: boolean;

  isSelectableInDebitNotes?: boolean;

  isNotEditableByUser?: boolean;
};

/**
 * InvoicedProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type InvoicedProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  voyageId?: string;

  voyageNo?: string;

  vesselCode?: string;

  vesselName?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipmentNumber?: string;

  shipmentName?: string;

  /** Format: uuid */
  tcoId?: string;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartnerName?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  portName?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerName?: string;

  invoiceRef?: string;

  /** Format: uuid */
  invoiceId?: string;

  invoiceNo?: string;

  /** Format: uuid */
  invoiceItemId?: string;
};

/**
 * LaytimeEntity from OpenAPI components.schemas
 */
export type LaytimeEntity = {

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

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  voyageItineraryItemId?: string;

  voyageItineraryItem?: VoyageIteneraryItemEntity;

  analystId?: string;

  analystFullName?: string;

  invoiceNo?: string;

  shipmentTerm?: string;

  status?: string;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  ldRate?: number;

  /** Format: double */
  demRatePerDay?: number;

  /** Format: double */
  desRatePerDay?: number;

  /** Format: double */
  allowedDurationInMinutes?: number;

  /** Format: double */
  usedDurationInMinutes?: number;

  /** Format: double */
  deductionDurationInMinutes?: number;

  /** Format: double */
  balanceDurationInMinutes?: number;

  /** Format: double */
  originalClaimAmount?: number;

  /** Format: double */
  amountPaidToOwner?: number;

  /** Format: date-time */
  layTimeCommenced?: string;

  /** Format: date-time */
  layTimeCompleted?: string;

  calculationType?: string;

  isIncludedInPL?: boolean;

  netUsedTimeType?: string;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: double */
  agreedDemurrage?: number;

  /** Format: double */
  agreedDespatch?: number;

  /** Format: double */
  demurrageAmount?: number;

  differenceReason?: string;

  calculationRemarks?: string;

  /** Format: double */
  difference?: number;

  isShowDemurrageStart?: boolean;

  isContinuousLaytime?: boolean;

  isOnceOnAlwaysOnDem?: boolean;

  isIncludeInPAndL?: boolean;

  isHHMMFormat?: boolean;

  isIgnoreWeekends?: boolean;

  isApplyAllocationPercentToRate?: boolean;

  /** Format: double */
  minimumAllowedInMinutes?: number;

  /** Format: double */
  graceTimeInMinutes?: number;

  items?: Array<LaytimeItemEntity>;
};

/**
 * LaytimeGroupEntity from OpenAPI components.schemas
 */
export type LaytimeGroupEntity = {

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

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  profitAndLoss?: VoyageProfitAndLossItemEntity;

  calculationType?: string;

  description?: string;

  status?: string;

  /** Format: uuid */
  analystId?: string;

  analystFullName?: string;

  claimNumber?: string;

  invoiceNo?: string;

  /** Format: double */
  demRatePerDay?: number;

  /** Format: double */
  desRatePerDay?: number;

  isCopyToAgreed?: boolean;

  /** Format: double */
  agreedAmountInUsd?: number;

  /** Format: double */
  allowedDurationInMinutes?: number;

  /** Format: double */
  usedDurationInMinutes?: number;

  /** Format: double */
  deductionDurationInMinutes?: number;

  /** Format: double */
  balanceDurationInMinutes?: number;

  /** Format: double */
  graceTimeDurationInMinutes?: number;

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
  counterpartyUsedQty?: number;

  /** Format: double */
  totalUsedQty?: number;

  shouldApplyAllocationPercentToRate?: boolean;

  items?: Array<LaytimeEntity>;
};

/**
 * LaytimeItemEntity from OpenAPI components.schemas
 */
export type LaytimeItemEntity = {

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

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: date-time */
  dateFrom?: string;

  /** Format: date-time */
  dateTo?: string;

  /** Format: double */
  duration?: number;

  /** Format: int32 */
  percentage?: number;

  remarks?: string;

  /** Format: double */
  deductionDuration?: number;

  /** Format: float */
  order?: number;

  itemMetaType?: string;

  laytimeActivity?: string;
};

/**
 * OfficeEntity from OpenAPI components.schemas
 */
export type OfficeEntity = {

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

  name: string;

  officeCode?: string;

  description?: string;

  address?: string;

  countryCode?: string;

  phone?: string;

  email?: string;

  officeType?: string;

  isTradeAreaOffice?: boolean;

  isBookingOffice?: boolean;

  isNonCommercialOffice?: boolean;

  /** Format: uuid */
  parentOfficeId?: string;

  abbreviation?: string;

  tradeAreas?: Array<TradeAreaEntity>;

  userOffices?: Array<UserOfficeEntity>;
};

/**
 * PIClubEntity from OpenAPI components.schemas
 */
export type PIClubEntity = {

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

  name: string;

  isIGPIMember: boolean;

  vesselOwnerHistory?: Array<VesselOwnerHistoryEntity>;
};

/**
 * PLDtoOverWriteValue from OpenAPI components.schemas
 */
export type PLDtoOverWriteValue = {

  isOverWrite?: boolean;

  /** Format: double */
  miscRevOver?: number;

  /** Format: double */
  miscVesselRevOver?: number;

  /** Format: double */
  miscExpenOver?: number;

  /** Format: double */
  etsPriceOver?: number;

  /** Format: date-time */
  commenDateOver?: string;

  bunkerOver?: Array<EstimateProfitAndLostBunkerConsumptionDto>;
};

/**
 * PLReducedDto from OpenAPI components.schemas
 */
export type PLReducedDto = {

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
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  shipmentRestrictionName?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  invoiceTypeName?: string;

  type?: string;

  description?: string;

  /** Format: double */
  baseValue?: number;

  /** Format: double */
  totalValue?: number;

  /** Format: double */
  totalValueInUsds?: number;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  costPerUnitInUsds?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;
};

/**
 * PLReducedDtoPagedResult from OpenAPI components.schemas
 */
export type PLReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<PLReducedDto>;
};

/**
 * PLReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type PLReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: PLReducedDtoPagedResult;
};

/**
 * PLSearchDto from OpenAPI components.schemas
 */
export type PLSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * PackingItemEntity from OpenAPI components.schemas
 */
export type PackingItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  name?: string;

  /** Format: int32 */
  quantity?: number;

  quantityUnit?: string;

  /** Format: float */
  width?: number;

  widthUnit?: string;

  /** Format: float */
  height?: number;

  heightUnit?: string;

  /** Format: float */
  weight?: number;

  weightUnit?: string;

  /** Format: float */
  volume?: number;

  volumeUnit?: string;

  /** Format: float */
  length?: number;

  lengthUnit?: string;

  /** Format: float */
  area?: number;

  areaUnit?: string;

  packageType?: string;
};

/**
 * PaymentEntity from OpenAPI components.schemas
 */
export type PaymentEntity = {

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

  tenantId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoiceTransaction?: InvoiceTransactionEntity;

  /** Format: uuid */
  invoiceTransactionId?: string;

  invoiceTransactionNo?: string;

  /** Format: date-time */
  entryDate?: string;

  /** Format: date-time */
  actDate?: string;

  externalReference?: string;

  paymentTransactionNo?: string;

  paymentMode?: string;

  bankCode?: string;

  /** Format: double */
  amount?: number;

  currency?: string;

  /** Format: double */
  amountUSD?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;

  memo?: string;

  /** Format: int32 */
  paymentType?: number;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartnerEntity?: BusinessPartnerEntity;

  originalPaymentTransactionNo?: string;

  paymentItems?: Array<PaymentItemEntity>;

  isAllocated?: boolean;

  isReversed?: boolean;

  /** Format: uuid */
  reversePaymentId?: string;

  isCreatedByUser?: boolean;
};

/**
 * PaymentItemEntity from OpenAPI components.schemas
 */
export type PaymentItemEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  paymentId?: string;

  payment?: PaymentEntity;

  /** Format: uuid */
  invoiceTransactionItemId?: string;

  invoiceTransactionItem?: InvoiceTransactionItemEntity;

  invoiceTransactionNo?: string;

  paymentTransactionNo?: string;

  /** Format: double */
  amount?: number;

  currency?: string;

  /** Format: double */
  amountUSD?: number;

  /** Format: double */
  exchangeRate?: number;

  /** Format: date-time */
  exchangeRateDate?: string;
};

/**
 * PaymentTermEntity from OpenAPI components.schemas
 */
export type PaymentTermEntity = {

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

  paymentTermCode?: string;

  paymentTermDescription?: string;

  paymentTermPeriodBasis?: string;

  /** Format: int32 */
  paymentTermPeriod?: number;
};

/**
 * PortDaCostItemEntity from OpenAPI components.schemas
 */
export type PortDaCostItemEntity = {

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

  /** Format: uuid */
  portDaGroupId?: string;

  portDaGroup?: PortDaGroupEntity;

  costItemId?: string;

  costItemLabel?: string;

  expenseCategory?: string;

  /** Format: double */
  proformaCost?: number;

  /** Format: double */
  additionalCost?: number;

  /** Format: double */
  finalCost?: number;

  /** Format: double */
  difference?: number;

  /** Format: double */
  proformaCostUSD?: number;

  /** Format: double */
  additionalCostUSD?: number;

  /** Format: double */
  finalCostUSD?: number;

  /** Format: double */
  differenceUSD?: number;

  daDeskComment?: string;

  /** Format: double */
  proformaPaid?: number;

  /** Format: double */
  adrPaid?: number;

  /** Format: double */
  aprPaid?: number;

  /** Format: double */
  finalPaid?: number;

  /** Format: double */
  totalPaid?: number;

  /** Format: double */
  proformaPaidUSD?: number;

  /** Format: double */
  adrPaidUSD?: number;

  /** Format: double */
  aprPaidUSD?: number;

  /** Format: double */
  finalPaidUSD?: number;

  /** Format: double */
  totalPaidUSD?: number;
};

/**
 * PortDaEntity from OpenAPI components.schemas
 */
export type PortDaEntity = {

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

  interfaceUniqueReference?: string;

  secondaryInterfaceUniqueReference?: string;

  tertiaryInterfaceUniqueReference?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  voyageNumber?: string;

  vesselName?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  iteneraryItem?: VoyageIteneraryItemEntity;

  portName?: string;

  portCallRef?: string;

  secondaryPortCallRef?: string;

  tertiaryPortCallRef?: string;

  invoiceIssuerName?: string;

  /** Format: uuid */
  vendorInvoicesId?: string;

  /** Format: uuid */
  mainDaId?: string;

  /** Format: uuid */
  supplementaryDaId?: string;

  mainDa?: PortDaGroupEntity;

  supplementaryDa?: PortDaGroupEntity;

  vendorInvoices?: PortDaGroupEntity;

  isAllocated?: boolean;
};

/**
 * PortDaGroupEntity from OpenAPI components.schemas
 */
export type PortDaGroupEntity = {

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

  currency?: string;

  state?: string;

  invoiceRef?: string;

  groupDaType?: string;

  costItems?: Array<PortDaCostItemEntity>;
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
 * PortEntity from OpenAPI components.schemas
 */
export type PortEntity = {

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

  portAgent?: BusinessPartnerEntity;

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

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;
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
 * ProfitAndLossItemDtoListApiResponse from OpenAPI components.schemas
 */
export type ProfitAndLossItemDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<ProfitAndLossItemDto>;
};

/**
 * QuotationEntity from OpenAPI components.schemas
 */
export type QuotationEntity = {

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

  /** Format: int32 */
  quotationNumber?: number;

  title?: string;

  description?: string;

  shipments?: Array<EstimateShipmentEntity>;
};

/**
 * RefreshTokenEntity from OpenAPI components.schemas
 */
export type RefreshTokenEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  refreshTokenHashed?: string;

  /** Format: date-time */
  expiresOnUtc?: string;

  /** Format: date-time */
  revokedOnUtc?: string;

  isActive?: boolean;

  userId?: string;

  user?: UserEntity;
};

/**
 * RoutingResponseDto from OpenAPI components.schemas
 */
export type RoutingResponseDto = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  endpoint?: string;

  /** Format: uuid */
  estimateId?: string;

  /** Format: uuid */
  fromPortId?: string;

  fromPortUnLoCode?: string;

  /** Format: uuid */
  toPortId?: string;

  toPortUnLoCode?: string;

  sourceName?: string;

  /** Format: double */
  fromLattitude?: number;

  /** Format: double */
  fromLongitude?: number;

  /** Format: double */
  toLattitude?: number;

  /** Format: double */
  toLongitude?: number;

  /** Format: double */
  totalDistanceInSeaMiles?: number;

  jsonString: string;

  blockPanama?: boolean;

  blockKiel?: boolean;

  blockSuez?: boolean;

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
};

/**
 * RoutingResponseEntity from OpenAPI components.schemas
 */
export type RoutingResponseEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  endpoint?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  fromPortId?: string;

  fromPortUnLoCode?: string;

  /** Format: uuid */
  toPortId?: string;

  toPortUnLoCode?: string;

  sourceName?: string;

  /** Format: double */
  fromLattitude?: number;

  /** Format: double */
  fromLongitude?: number;

  /** Format: double */
  toLattitude?: number;

  /** Format: double */
  toLongitude?: number;

  /** Format: double */
  totalDistanceInSeaMiles?: number;

  jsonString: string;

  blockPanama?: boolean;

  blockKiel?: boolean;

  blockSuez?: boolean;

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
};

/**
 * ShipmentCommissionEntity from OpenAPI components.schemas
 */
export type ShipmentCommissionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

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

  /** Format: double */
  usdExchangeRate?: number;

  currencyCode?: string;

  commissionInvoicingType?: string;

  commisionIncludedInFreightInvoice?: boolean;

  demurageCommissionableType?: string;

  isDemurageComissionable?: boolean;

  isPartialDeduction?: boolean;

  demurageCommissionIncludedInFreightInvoice?: boolean;

  commissionIncludedInLaytimeInvoice?: boolean;
};

/**
 * ShipmentDimensionsEntity from OpenAPI components.schemas
 */
export type ShipmentDimensionsEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  type?: string;

  /** Format: double */
  value?: number;

  unit?: string;

  remark?: string;
};

/**
 * ShipmentEntity from OpenAPI components.schemas
 */
export type ShipmentEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  cargoTypeId?: string;

  shipmentName?: string;

  /** Format: date-time */
  laycanFromDate?: string;

  /** Format: date-time */
  laycanToDate?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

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
  despatchRatePerDayInUsds?: number;

  freightType?: string;

  /** Format: double */
  freightTotal?: number;

  /** Format: double */
  freightTotalInUsd?: number;

  /** Format: double */
  freightRate?: number;

  currencyCode?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  shipmentDescription?: string;

  otherInformation?: string;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  remarks?: string;

  /** Format: double */
  cpQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: double */
  invoiceQuantity?: number;

  tradeArea?: string;

  coordinator?: string;

  shipmentType?: string;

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

  baseCpType?: string;

  vetting?: string;

  confirmedLaycan?: boolean;

  demurrageDespatchCurrency?: string;

  /** Format: double */
  demurrageRatePerDay?: number;

  /** Format: double */
  despatchRatePerDay?: number;

  /** Format: uuid */
  invoiceDueDateTermId?: string;

  invoiceDueDateTerm?: InvoiceDueDateTermEntity;

  /** Format: date-time */
  cpDate?: string;

  charteringPersonInCharge?: string;

  /** Format: date-time */
  bookingDate?: string;

  contractOfAffreightmentNumber?: string;

  paymentTerm?: PaymentTermEntity;

  /** Format: uuid */
  paymentTermId?: string;

  billBy?: string;

  /** Format: uuid */
  billViaCompanyId?: string;

  billViaCompany?: BusinessPartnerEntity;

  /** Format: double */
  nominatedQuantity?: number;

  confirmShipmentNumber?: string;

  shipmentNumber?: string;

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: date-time */
  lastSyncedDate?: string;

  /** Format: double */
  invoicedFreightAmount?: number;

  commissions?: Array<ShipmentCommissionEntity>;

  ports?: Array<ShipmentPortEntity>;

  estimates?: Array<EstimateShipmentEntity>;

  packingItems?: Array<PackingItemEntity>;

  profitAndLossItems?: Array<ShipmentProfitAndLossItemEntity>;

  instructions?: Array<ShipmentInstructionEntity>;

  restrictions?: Array<ShipmentRestrictionEntity>;

  dimensions?: Array<ShipmentDimensionsEntity>;

  portOptions?: Array<ShipmentPortOptionEntity>;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;

  freightInvoicePercentages?: Array<FreightInvoicePercentageEntity>;

  laytimeGroups?: Array<LaytimeGroupEntity>;

  quantities?: Array<ShipmentQuantityEntity>;

  nominatedShipmentQuantitiesStowageFactorUnit?: string;

  actualShipmentQuantitiesStowageFactorUnit?: string;

  purchaseNumber?: string;

  customerReference?: string;

  technicalInquiryNumber?: string;

  emailMessageId?: string;

  bunkerAdjustmentFactorRemark?: string;

  /** Format: uuid */
  coaId?: string;

  coa?: CoaEntity;
};

/**
 * ShipmentInstructionEntity from OpenAPI components.schemas
 */
export type ShipmentInstructionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  emailAddress?: string;

  description?: string;

  containPositionUpdates?: boolean;

  containInvoices?: boolean;

  containDocumnentation?: boolean;
};

/**
 * ShipmentPortEntity from OpenAPI components.schemas
 */
export type ShipmentPortEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: date-time */
  billOfLadingDate?: string;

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

  isEca?: boolean;

  timeZone?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  portTermId?: string;

  portTerm?: TermEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;
};

/**
 * ShipmentPortOptionEntity from OpenAPI components.schemas
 */
export type ShipmentPortOptionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  portTermId?: string;

  portTerm?: TermEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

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

  subCompetitiveDA?: boolean;

  berthDescription?: string;

  isChartererAgent?: boolean;

  isChartererBerth?: boolean;

  remark?: string;
};

/**
 * ShipmentProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type ShipmentProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;
};

/**
 * ShipmentQuantityEntity from OpenAPI components.schemas
 */
export type ShipmentQuantityEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;
};

/**
 * ShipmentRestrictionEntity from OpenAPI components.schemas
 */
export type ShipmentRestrictionEntity = {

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

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  archetypeId?: string;

  name?: string;

  dataType?: string;

  value?: string;
};

/**
 * ShipyardEntity from OpenAPI components.schemas
 */
export type ShipyardEntity = {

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

  name: string;

  country: string;

  vessels?: Array<VesselEntity>;
};

/**
 * SpeedWithTCEValue from OpenAPI components.schemas
 */
export type SpeedWithTCEValue = {

  /** Format: double */
  speedInKnots?: number;

  /** Format: double */
  tceValue?: number;

  /** Format: double */
  profitValue?: number;
};

/**
 * StorageObjectEntity from OpenAPI components.schemas
 */
export type StorageObjectEntity = {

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

  pathKey?: string;

  name?: string;

  owner?: string;

  region?: string;

  department?: string;

  isFolder?: boolean;

  extension?: string;

  /** Format: float */
  size?: number;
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
 * TciEntity from OpenAPI components.schemas
 */
export type TciEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryPort?: PortEntity;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryPort?: PortEntity;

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

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  timeCharterNumber: string;

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  rates?: Array<TimeCharterRateEntity>;

  bunkerEntries?: Array<TimeCharterBunkerEntryEntity>;

  profitAndLossItems?: Array<TimeCharterProfitAndLossItemEntity>;

  /** Format: int32 */
  statusStage?: number;

  isConfirmed?: boolean;

  confirmBy?: string;

  /** Format: date-time */
  confirmDate?: string;

  /** Format: date-time */
  voyageDate?: string;

  contractType?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: date-time */
  cpDate?: string;

  commissions?: Array<TimeCharterCommissionEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  invoiceItems?: Array<InvoiceItemEntity>;

  entityType?: string;

  status?: string;

  previousStatus?: string;
};

/**
 * TcoEntity from OpenAPI components.schemas
 */
export type TcoEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryPort?: PortEntity;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryPort?: PortEntity;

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

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  timeCharterNumber: string;

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  rates?: Array<TimeCharterRateEntity>;

  bunkerEntries?: Array<TimeCharterBunkerEntryEntity>;

  profitAndLossItems?: Array<TimeCharterProfitAndLossItemEntity>;

  /** Format: int32 */
  statusStage?: number;

  isConfirmed?: boolean;

  confirmBy?: string;

  /** Format: date-time */
  confirmDate?: string;

  /** Format: date-time */
  voyageDate?: string;

  contractType?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: date-time */
  cpDate?: string;

  commissions?: Array<TimeCharterCommissionEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  invoiceItems?: Array<InvoiceItemEntity>;

  entityType?: string;

  status?: string;

  previousStatus?: string;

  estimates?: Array<EstimateTcoEntity>;

  voyages?: Array<VoyageEntity>;
};

/**
 * TermEntity from OpenAPI components.schemas
 */
export type TermEntity = {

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

  termCode: string;

  termType?: string;

  termName?: string;

  description?: string;

  /** Format: double */
  factor?: number;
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
 * TimeCharterBunkerEntryEntity from OpenAPI components.schemas
 */
export type TimeCharterBunkerEntryEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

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

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;
};

/**
 * TimeCharterClaimBunkerEntity from OpenAPI components.schemas
 */
export type TimeCharterClaimBunkerEntity = {

  /** Format: uuid */
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  /** Format: double */
  amountAtStart?: number;

  /** Format: double */
  amountAtEnd?: number;
};

/**
 * TimeCharterClaimEntity from OpenAPI components.schemas
 */
export type TimeCharterClaimEntity = {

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

  type?: string;

  offHireType?: string;

  status?: string;

  /** Format: int32 */
  factor?: number;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  profitAndLossItems?: Array<VoyageProfitAndLossItemEntity>;

  timeCharterClaimItems?: Array<TimeCharterClaimItemEntity>;

  timeCharterClaimBunkers?: Array<TimeCharterClaimBunkerEntity>;
};

/**
 * TimeCharterClaimItemEntity from OpenAPI components.schemas
 */
export type TimeCharterClaimItemEntity = {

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

  /** Format: uuid */
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  iteneraryItemId?: string;

  iteneraryItem?: VoyageIteneraryItemEntity;

  timeSetting?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  durationInMinutes?: number;

  /** Format: int32 */
  sealegDurationInMinutes?: number;
};

/**
 * TimeCharterCommissionEntity from OpenAPI components.schemas
 */
export type TimeCharterCommissionEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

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

  /** Format: double */
  usdExchangeRate?: number;

  currencyCode?: string;

  commissionInvoicingType?: string;

  commisionIncludedInFreightInvoice?: boolean;

  demurageCommissionableType?: string;

  isDemurageComissionable?: boolean;

  demurageCommissionIncludedInFreightInvoice?: boolean;

  /** Format: uuid */
  commissionInvoiceItemId?: string;

  commissionInvoiceItem?: InvoiceItemEntity;
};

/**
 * TimeCharterEntity from OpenAPI components.schemas
 */
export type TimeCharterEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  officeInChargeId?: string;

  officeInCharge?: OfficeEntity;

  assigneeId?: string;

  assignee?: UserEntity;

  /** Format: uuid */
  customerId?: string;

  customer?: BusinessPartnerEntity;

  /** Format: uuid */
  tradeAreaId?: string;

  tradeAreaOffice?: TradeAreaEntity;

  /** Format: uuid */
  deliveryPortId?: string;

  deliveryPort?: PortEntity;

  deliveryArea?: string;

  /** Format: date-time */
  estimateDeliveryDate?: string;

  /** Format: date-time */
  actualDeliveryDate?: string;

  /** Format: uuid */
  reDeliveryPortId?: string;

  reDeliveryPort?: PortEntity;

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

  /** Format: double */
  maxVesselAgeInYears?: number;

  /** Format: double */
  totalCommissionInPercents?: number;

  coordinator?: string;

  remarks?: string;

  timeCharterNumber: string;

  /** Format: uuid */
  requestId?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  rates?: Array<TimeCharterRateEntity>;

  bunkerEntries?: Array<TimeCharterBunkerEntryEntity>;

  profitAndLossItems?: Array<TimeCharterProfitAndLossItemEntity>;

  entityType?: string;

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

  contractType?: string;

  billingPeriod?: string;

  billingSchedule?: string;

  /** Format: date-time */
  cpDate?: string;

  commissions?: Array<TimeCharterCommissionEntity>;

  timeCharterOtherRevenues?: Array<TimeCharterOtherRevenueEntity>;

  invoiceItems?: Array<InvoiceItemEntity>;
};

/**
 * TimeCharterOtherRevenueEntity from OpenAPI components.schemas
 */
export type TimeCharterOtherRevenueEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  timeCharterId?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  itemType?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  invoiceType?: InvoiceTypeEntity;

  plItemType?: string;

  plItemName?: string;

  currency?: string;

  baseCurrency?: string;

  companyCode?: string;

  vendorId?: string;

  vendorType?: string;

  vendorNo?: string;

  vendorName?: string;

  description?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountInUSD?: number;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  price?: number;

  plCode?: string;

  isCommissionable?: boolean;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  usdExchangeRate?: number;

  /** Format: int32 */
  tcHirePosition?: number;

  /** Format: date-time */
  periodFrom?: string;

  /** Format: date-time */
  periodTo?: string;

  /** Format: double */
  duration?: number;

  /** Format: double */
  rate?: number;

  rateUnit?: string;

  /** Format: uuid */
  timeCharterCommissionId?: string;

  timeCharterCommission?: TimeCharterCommissionEntity;

  isExcludedFromActualPL?: boolean;
};

/**
 * TimeCharterProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type TimeCharterProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;
};

/**
 * TimeCharterRateEntity from OpenAPI components.schemas
 */
export type TimeCharterRateEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;
};

/**
 * TradeAreaEntity from OpenAPI components.schemas
 */
export type TradeAreaEntity = {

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

  name: string;

  /** Format: uuid */
  officeId?: string;

  office?: OfficeEntity;

  abbreviation?: string;

  polygon?: string;

  ports?: Array<PortEntity>;

  shipments?: Array<ShipmentEntity>;
};

/**
 * UserEntity from OpenAPI components.schemas
 */
export type UserEntity = {

  id?: string;

  userName?: string;

  normalizedUserName?: string;

  email?: string;

  normalizedEmail?: string;

  emailConfirmed?: boolean;

  passwordHash?: string;

  securityStamp?: string;

  concurrencyStamp?: string;

  phoneNumber?: string;

  phoneNumberConfirmed?: boolean;

  twoFactorEnabled?: boolean;

  /** Format: date-time */
  lockoutEnd?: string;

  lockoutEnabled?: boolean;

  /** Format: int32 */
  accessFailedCount?: number;

  fullName: string;

  team?: string;

  userOffices?: Array<UserOfficeEntity>;

  refreshTokens?: Array<RefreshTokenEntity>;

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
};

/**
 * UserOfficeEntity from OpenAPI components.schemas
 */
export type UserOfficeEntity = {

  userId?: string;

  user?: UserEntity;

  /** Format: uuid */
  officeId?: string;

  office?: OfficeEntity;

  isDefault?: boolean;
};

/**
 * VesselBunkerTypeEntity from OpenAPI components.schemas
 */
export type VesselBunkerTypeEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  bunkerEventType?: string;

  /** Format: int32 */
  priorityNumber?: number;
};

/**
 * VesselContactEntity from OpenAPI components.schemas
 */
export type VesselContactEntity = {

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

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  type?: string;

  value: string;

  phoneNetwork?: string;

  phonePrefix?: string;

  isPrimary?: boolean;
};

/**
 * VesselCraneEntity from OpenAPI components.schemas
 */
export type VesselCraneEntity = {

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

  craneType?: string;

  manufacturer?: string;

  /** Format: double */
  liftingCapacity?: number;

  /** Format: uuid */
  vesselSpecificationId?: string;

  vesselSpecification?: VesselSpecificationEntity;
};

/**
 * VesselEntity from OpenAPI components.schemas
 */
export type VesselEntity = {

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

  tenantId?: string;

  vesselName: string;

  /** Format: int32 */
  imoNumber: number;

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

  openingPositionPort?: PortEntity;

  /** Format: uuid */
  shipyardId?: string;

  shipyard?: ShipyardEntity;

  /** Format: uuid */
  classSocietyId?: string;

  classSociety?: ClassSocietyEntity;

  /** Format: uuid */
  vesselTypeId?: string;

  vesselType?: VesselTypeEntity;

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

  vesselContacts?: Array<VesselContactEntity>;

  bunkersOnboard?: Array<BunkerOnboardEntity>;

  bunkerTypes?: Array<VesselBunkerTypeEntity>;

  /** Format: uuid */
  consumptionRateProfileId?: string;

  vesselConsumptionRates?: Array<ConsumptionRateEntity>;

  vesselSpecification?: VesselSpecificationEntity;

  /** Format: uuid */
  vesselOwnerId?: string;

  vesselOwnershipType?: string;

  vesselOwner?: BusinessPartnerEntity;

  vesselNameHistories?: Array<VesselNameHistoryEntity>;

  vesselFlagHistories?: Array<VesselFlagHistoryEntity>;

  vesselOwnerHistories?: Array<VesselOwnerHistoryEntity>;

  vesselTechnicalManagerHistories?: Array<VesselTechnicalManagerHistoryEntity>;

  voyages?: Array<VoyageEntity>;

  tcos?: Array<TcoEntity>;

  tcis?: Array<TciEntity>;

  formerName?: string;

  companyCode?: string;

  operator?: string;

  isActive?: boolean;

  /** Format: date-time */
  lastSyncedDate?: string;
};

/**
 * VesselFlagHistoryEntity from OpenAPI components.schemas
 */
export type VesselFlagHistoryEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: date-time */
  effectiveDate?: string;

  flag?: string;

  callSign?: string;

  mmsi?: string;
};

/**
 * VesselNameHistoryEntity from OpenAPI components.schemas
 */
export type VesselNameHistoryEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: date-time */
  effectiveDate?: string;

  name?: string;
};

/**
 * VesselOwnerHistoryEntity from OpenAPI components.schemas
 */
export type VesselOwnerHistoryEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: date-time */
  effectiveDate?: string;

  /** Format: uuid */
  businessPartnerId: string;

  businessPartnerName?: string;

  ownerGroup?: string;

  isBBCCoAssured?: boolean;

  /** Format: uuid */
  piClubId?: string;

  piClub?: PIClubEntity;
};

/**
 * VesselSpecificationEntity from OpenAPI components.schemas
 */
export type VesselSpecificationEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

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

  /** Format: email */
  email?: string;

  /** Format: date-time */
  builtYear?: string;

  co2Fitted?: boolean;

  /** Format: uuid */
  portOfRegistryId?: string;

  portOfRegistry?: PortEntity;

  disponentOwner?: string;

  ventilation?: string;

  scrubberType?: string;

  hatchType?: string;

  cranes?: Array<VesselCraneEntity>;
};

/**
 * VesselTechnicalManagerHistoryEntity from OpenAPI components.schemas
 */
export type VesselTechnicalManagerHistoryEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: date-time */
  effectiveDate?: string;

  /** Format: uuid */
  businessPartnerId: string;

  businessPartnerName?: string;
};

/**
 * VesselTypeEntity from OpenAPI components.schemas
 */
export type VesselTypeEntity = {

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

  tenantId?: string;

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

  vessels?: Array<VesselEntity>;
};

/**
 * VoyageBunkerEventEntity from OpenAPI components.schemas
 */
export type VoyageBunkerEventEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: int32 */
  itemNumber?: number;

  categoryName?: string;

  isMixAvailable?: boolean;

  isMixDisabled?: boolean;

  isReportedByVessel?: boolean;

  /** Format: date-time */
  lastReportedAt?: string;

  /** Format: date-time */
  timeStart?: string;

  /** Format: date-time */
  timeEnd?: string;

  timeZone?: string;

  /** Format: uuid */
  bunkerOrderId?: string;

  /** Format: uuid */
  bunkerOrderItemId?: string;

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

  bioBlendOptionsJson?: string;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  voyageIteneraryItem?: VoyageIteneraryItemEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  etsEvents?: Array<VoyageEtsEventEntity>;
};

/**
 * VoyageBunkerLotConsumptionDetailEntity from OpenAPI components.schemas
 */
export type VoyageBunkerLotConsumptionDetailEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  vesselReportId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  portId?: string;

  bunkerEventType?: string;

  isEstimated?: boolean;

  isReceived?: boolean;

  /** Format: double */
  reportedRobInMetricTons?: number;

  /** Format: double */
  consumedAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfConsumption?: string;

  /** Format: double */
  fuelEuFactor?: number;

  /** Format: double */
  fuelEuGhgIntensityReductionValue?: number;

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
  fuelEuVesselPenaltyValue?: number;

  /** Format: double */
  etsFactor?: number;

  /** Format: double */
  etsPhaseInFactor?: number;

  /** Format: double */
  etsPricePerMetricTonInUsds?: number;

  /** Format: double */
  etsTotalExpenseInUsds?: number;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  consumtionExpenseInUsds?: number;

  /** Format: uuid */
  voyageBunkerLotId?: string;

  voyageBunkerLot?: VoyageBunkerLotEntity;
};

/**
 * VoyageBunkerLotEntity from OpenAPI components.schemas
 */
export type VoyageBunkerLotEntity = {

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

  wfosBunkerLotId?: string;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  /** Format: double */
  pricePerMetricTonInUsds?: number;

  /** Format: double */
  remainingAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfReceival?: string;

  isEmpty?: boolean;

  isLifted?: boolean;

  isInitial?: boolean;

  isEca?: boolean;

  /** Format: double */
  initialQuantityInMetricTons?: number;

  /** Format: double */
  endQuantityInMetricTons?: number;

  /** Format: uuid */
  receivalPortId?: string;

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
  co2eqWellToTankFactor?: number;

  /** Format: double */
  co2eqTankToWakeFactor?: number;

  /** Format: double */
  co2eqWellToWakeFactor?: number;

  /** Format: int32 */
  bunkerLotPriorityNumber?: number;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;

  bioBlendOptionsJson?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselEntity;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerType?: BunkerTypeEntity;

  consumptionDetails?: Array<VoyageBunkerLotConsumptionDetailEntity>;
};

/**
 * VoyageEntity from OpenAPI components.schemas
 */
export type VoyageEntity = {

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

  tenantId?: string;

  voyageNumber?: string;

  oldVoyageNumber?: string;

  code?: string;

  remarks?: string;

  isConsecutiveVoyage?: boolean;

  isVoyageBackgroundRunning?: boolean;

  voyageRemarks?: Array<VoyageRemarkEntity>;

  status?: string;

  previousStatus?: string;

  isCommenced?: boolean;

  isCompleted?: boolean;

  isClosed?: boolean;

  profitAndLosses?: Array<VoyageProfitAndLossEntity>;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  portDaId?: string;

  /** Format: uuid */
  vesselId?: string;

  /** Format: double */
  speed?: number;

  vessel?: VesselEntity;

  /** Format: uuid */
  tcoId?: string;

  tco?: TcoEntity;

  bunkerLots?: Array<VoyageBunkerLotEntity>;

  laytimeGroups?: Array<LaytimeGroupEntity>;

  invoices?: Array<InvoiceEntity>;

  shipments?: Array<ShipmentEntity>;

  iteneraryItems?: Array<VoyageIteneraryItemEntity>;

  profitAndLossItems?: Array<VoyageProfitAndLossItemEntity>;

  estimateLinks?: Array<VoyageEstimateLinkEntity>;

  /** Format: uuid */
  operatorId?: string;

  /** Format: uuid */
  charteringBrokerId?: string;

  voyagePersonsInCharge?: Array<VoyagePersonInChargeEntity>;

  /** Format: date-time */
  commenceDateTime?: string;

  /** Format: date-time */
  completeDateTime?: string;

  operationType?: string;

  fixtureNumber?: string;

  /** Format: date-time */
  fixtureDate?: string;

  note?: string;

  /** Format: date-time */
  lastSyncedDate?: string;

  voyageOtherRevenues?: Array<VoyageOtherRevenueEntity>;

  invoiceItems?: Array<InvoiceItemEntity>;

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

  /** Format: uuid */
  regionalOperatorLoadingId?: string;

  /** Format: uuid */
  regionalOperatorDischargingId?: string;

  /** Format: uuid */
  marineAccountantId?: string;

  /** Format: uuid */
  documentorId?: string;

  fuelEuCalculationMethod?: string;

  /** Format: int32 */
  iteneraryItemCounter?: number;
};

/**
 * VoyageEstimateLinkEntity from OpenAPI components.schemas
 */
export type VoyageEstimateLinkEntity = {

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

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  isPrimary?: boolean;
};

/**
 * VoyageEtsEventEntity from OpenAPI components.schemas
 */
export type VoyageEtsEventEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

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

  /** Format: uuid */
  bunkerEventId?: string;

  bunkerEvent?: VoyageBunkerEventEntity;
};

/**
 * VoyageIteneraryItemEntity from OpenAPI components.schemas
 */
export type VoyageIteneraryItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  reasonForVisit?: string;

  /** Format: double */
  cargoQuantity?: number;

  /** Format: double */
  billOfLadingQuantity?: number;

  /** Format: date-time */
  billOfLadingDate?: string;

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

  isEca?: boolean;

  timeZone?: string;

  portCallNote?: string;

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

  /** Format: double */
  totalTimeAtPortInDays?: number;

  /** Format: double */
  totalTimeAtSeaInDays?: number;

  isCanal?: boolean;

  isPassingPoint?: boolean;

  /** Format: double */
  intraCanalDistanceInSeaMiles?: number;

  isParentItem?: boolean;

  /** Format: uuid */
  parentItemId?: string;

  isBallast?: boolean;

  isLocked?: boolean;

  isMainItem?: boolean;

  isVesselArrived?: boolean;

  isDistanceReported?: boolean;

  isVesselDeparted?: boolean;

  isBerthed?: boolean;

  isUnBerthed?: boolean;

  disableAutoSumChildren?: boolean;

  /** Format: double */
  pilotDistanceInSeaMiles?: number;

  isExcludedByVesselReport?: boolean;

  isCustomPoint?: boolean;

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

  fixedItemCode?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  portTermId?: string;

  portTerm?: TermEntity;

  /** Format: uuid */
  shipmentTermId?: string;

  shipmentTerm?: TermEntity;

  laytimeItems?: Array<LaytimeEntity>;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateIteneraryItemId?: string;

  /** Format: uuid */
  portDaId?: string;

  portDa?: PortDaEntity;

  bunkerEvents?: Array<VoyageBunkerEventEntity>;
};

/**
 * VoyageOtherRevenueEntity from OpenAPI components.schemas
 */
export type VoyageOtherRevenueEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  sourceInvoiceId?: string;

  sourceInvoice?: InvoiceEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  portId?: string;

  port?: PortEntity;

  /** Format: uuid */
  shipmentCommissionId?: string;

  shipmentCommission?: ShipmentCommissionEntity;

  itemType?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  invoiceType?: InvoiceTypeEntity;

  plItemType?: string;

  plItemName?: string;

  currency?: string;

  baseCurrency?: string;

  companyCode?: string;

  vendorId?: string;

  vendorType?: string;

  vendorNo?: string;

  vendorName?: string;

  description?: string;

  remarks?: string;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountInUSD?: number;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  price?: number;

  plCode?: string;

  isCommissionable?: boolean;

  /** Format: date-time */
  usdExchangeRateDate?: string;

  /** Format: double */
  usdExchangeRate?: number;

  isExcludedFromActualPL?: boolean;
};

/**
 * VoyagePersonInChargeEntity from OpenAPI components.schemas
 */
export type VoyagePersonInChargeEntity = {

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

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  role?: string;

  userId?: string;

  user?: UserEntity;
};

/**
 * VoyageProfitAndLossEntity from OpenAPI components.schemas
 */
export type VoyageProfitAndLossEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: double */
  totalProfitValue?: number;

  /** Format: double */
  voyageResultValue?: number;

  /** Format: double */
  netVoyageDaysValue?: number;

  /** Format: double */
  voyageExpenseValue?: number;

  /** Format: double */
  dailyProfitValue?: number;

  /** Format: double */
  tceValue?: number;

  /** Format: double */
  netRevenuesValue?: number;

  /** Format: double */
  freightValue?: number;

  /** Format: double */
  miscRevenuesValue?: number;

  /** Format: double */
  laytimeClaimsValue?: number;

  /** Format: double */
  externalCommissionValue?: number;

  /** Format: double */
  internalCommissionValue?: number;

  /** Format: double */
  canalExpenseValue?: number;

  /** Format: double */
  portExpenseValue?: number;

  /** Format: double */
  cargoExpenseValue?: number;

  /** Format: double */
  miscExpenseValue?: number;

  /** Format: double */
  chartererExpensesValue?: number;

  /** Format: double */
  ownerExpensesValue?: number;

  /** Format: double */
  ownerRebillsValue?: number;

  /** Format: double */
  bunkerExpenseValue?: number;

  /** Format: double */
  emissionExpenseValue?: number;

  /** Format: double */
  emissionCost?: number;

  /** Format: double */
  emissionQuantity?: number;

  /** Format: double */
  vesselExpenseValue?: number;

  /** Format: double */
  vesselCVEValue?: number;

  /** Format: double */
  vesselOtherExpensesValue?: number;

  /** Format: double */
  tcoHireValue?: number;

  /** Format: double */
  tcoMiscRevenueValue?: number;

  /** Format: double */
  tcoCommissionsValue?: number;

  /** Format: double */
  tcoOffHireValue?: number;

  /** Format: double */
  tcoOffHireCVEValue?: number;

  /** Format: double */
  tcocveValue?: number;

  /** Format: double */
  tcoBunkerAdjustmentValue?: number;

  /** Format: double */
  tcoHoldCleaningValue?: number;

  /** Format: double */
  tcoMiscExpenseValue?: number;

  /** Format: double */
  uncategorizedValue?: number;

  /** Format: double */
  vesselHireValue?: number;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  /** Format: double */
  vesselHireCostPerDay?: number;

  /** Format: double */
  seaDays?: number;

  /** Format: double */
  portDays?: number;

  /** Format: double */
  offHireDays?: number;

  /** Format: double */
  offHireValue?: number;

  /** Format: double */
  offHireBunkerValue?: number;

  /** Format: double */
  fuelEuValue?: number;

  /** Format: date-time */
  commenceDate?: string;

  /** Format: date-time */
  completionDate?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  voyageProfitAndLossStage?: string;
};

/**
 * VoyageProfitAndLossItemEntity from OpenAPI components.schemas
 */
export type VoyageProfitAndLossItemEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  type?: string;

  plItemName?: string;

  refId?: string;

  description?: string;

  paymentBasis?: string;

  /** Format: double */
  paymentRateInPercents?: number;

  /** Format: double */
  amountOfUnits?: number;

  nameOfUnit?: string;

  /** Format: date-time */
  startDate?: string;

  /** Format: date-time */
  endDate?: string;

  /** Format: int32 */
  duration?: number;

  isExcludedFromPL?: boolean;

  isCommissionable?: boolean;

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
  timeCharterClaimId?: string;

  timeCharterClaim?: TimeCharterClaimEntity;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  /** Format: uuid */
  estimateId?: string;

  estimate?: EstimateEntity;

  /** Format: uuid */
  shipmentId?: string;

  shipment?: ShipmentEntity;

  /** Format: uuid */
  invoiceId?: string;

  invoice?: InvoiceEntity;

  /** Format: uuid */
  timeCharterId?: string;

  timeCharter?: TimeCharterEntity;

  /** Format: uuid */
  laytimeId?: string;

  laytime?: LaytimeEntity;

  /** Format: uuid */
  laytimeGroupId?: string;

  laytimeGroup?: LaytimeGroupEntity;

  /** Format: uuid */
  businessPartnerId?: string;

  businessPartner?: BusinessPartnerEntity;

  /** Format: uuid */
  estimateShipmentRestrictionId?: string;

  /** Format: uuid */
  shipmentRestrictionId?: string;

  /** Format: uuid */
  estimateShipmentId?: string;

  /** Format: uuid */
  estimateTcoId?: string;

  /** Format: uuid */
  shipmentPortId?: string;

  /** Format: uuid */
  estimateShipmentPortId?: string;

  /** Format: uuid */
  portID?: string;

  /** Format: uuid */
  invoiceTypeId?: string;

  /** Format: uuid */
  iteneraryItemId?: string;

  /** Format: uuid */
  tracingId?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  sourceProfitAndLossItemId?: string;
};

/**
 * VoyageReduceDto from OpenAPI components.schemas
 */
export type VoyageReduceDto = {

  /** Format: uuid */
  id?: string;

  voyageNumber?: string;

  code?: string;

  status?: string;
};

/**
 * VoyageRemarkEntity from OpenAPI components.schemas
 */
export type VoyageRemarkEntity = {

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

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageEntity;

  remark?: string;
};

/**
 * WorkSheetEntity from OpenAPI components.schemas
 */
export type WorkSheetEntity = {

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

  tenantId?: string;

  workSheetName?: string;

  /** Format: int32 */
  index?: number;

  workSheetEstimate?: Array<WorkSheetEstimateEntity>;
};

/**
 * WorkSheetEstimateEntity from OpenAPI components.schemas
 */
export type WorkSheetEstimateEntity = {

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

  tenantId?: string;

  /** Format: uuid */
  worksheetId?: string;

  workSheetEntity?: WorkSheetEntity;

  /** Format: uuid */
  estimateId?: string;

  estimateEntity?: EstimateEntity;
};
