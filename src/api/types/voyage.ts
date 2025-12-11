/**
 * Voyage Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * BaseIteneraryItemDto from OpenAPI components.schemas
 */
export type BaseIteneraryItemDto = {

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
};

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
 * BunkerEventPosition from OpenAPI components.schemas
 */
export type BunkerEventPosition = 'None' | 'OnSea' | 'InPort' | 'OnSeaReport' | 'All';

/**
 * BunkerInvoiceDto from OpenAPI components.schemas
 */
export type BunkerInvoiceDto = {

  /** Format: uuid */
  invoiceId?: string;

  invoiceNo?: string;

  invoiceType?: string;
};

/**
 * BunkerInvoiceItemDto from OpenAPI components.schemas
 */
export type BunkerInvoiceItemDto = {

  /** Format: uuid */
  invoiceId?: string;

  invoiceNo?: string;

  status?: string;

  vendorName?: string;

  paymentTermDescription?: string;

  /** Format: date-time */
  invoiceDate?: string;

  /** Format: uuid */
  invoiceItemId?: string;

  plItemName?: string;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  price?: number;

  currency?: string;

  /** Format: double */
  exchangeRate?: number;

  /** Format: double */
  amount?: number;

  /** Format: double */
  amountUSD?: number;
};

/**
 * BunkerInvoicesApprovalDto from OpenAPI components.schemas
 */
export type BunkerInvoicesApprovalDto = {

  /** Format: uuid */
  bunkerOrderId?: string;

  onlyBunkerOrderItemIds?: Array<string>;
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
 * BunkerOrderAdditionalCostDto from OpenAPI components.schemas
 */
export type BunkerOrderAdditionalCostDto = {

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
  bunkerOrderId?: string;

  /** Format: uuid */
  bunkerOrderItemId?: string;

  invoiceItem?: string;

  /** Format: uuid */
  vendorId?: string;

  vendorName?: string;

  applicableTo?: string;

  description?: string;

  freightType?: string;

  /** Format: double */
  rate?: number;

  /** Format: double */
  quantity?: number;

  /** Format: double */
  amount?: number;

  /** Format: uuid */
  currencyId?: string;

  /** Format: uuid */
  currencyExchangeRateId?: string;

  /** Format: double */
  amountInUSD?: number;
};

/**
 * BunkerOrderCrudDto from OpenAPI components.schemas
 */
export type BunkerOrderCrudDto = {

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

  orderCode?: string;

  /** Format: int32 */
  itemNumber?: number;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  /** Format: uuid */
  portId?: string;

  /** Format: uuid */
  sellerId?: string;

  /** Format: uuid */
  supplierId?: string;

  /** Format: uuid */
  agentId?: string;

  /** Format: uuid */
  brokerId?: string;

  /** Format: uuid */
  purchaseCompanyId?: string;

  /** Format: uuid */
  currencyId?: string;

  /** Format: uuid */
  currencyExchangeRateId?: string;

  /** Format: date-time */
  windowDeliveryTimeStart?: string;

  /** Format: date-time */
  windowDeliveryTimeEnd?: string;

  sednaId?: string;

  status?: string;

  hotWorks?: boolean;

  imoCargoOnBoard?: boolean;

  isoRequirements?: string;

  /** Format: double */
  bargingCost?: number;

  requestNote?: string;

  requestById?: string;

  bunkerOrderItems?: Array<BunkerOrderItemDto>;

  additionalCosts?: Array<BunkerOrderAdditionalCostDto>;

  bunkerInvoiceItems?: Array<BunkerInvoiceItemDto>;

  portName?: string;

  sellerName?: string;

  supplierName?: string;

  brokerName?: string;

  purchaseCompanyName?: string;

  agentName?: string;

  /** Format: date-time */
  eta?: string;

  /** Format: date-time */
  etb?: string;

  /** Format: date-time */
  etd?: string;

  iteneraryItemsOfVoyage?: Array<BaseIteneraryItemDto>;

  requestBy?: string;

  vesselName?: string;

  voyageCode?: string;
};

/**
 * BunkerOrderItemDto from OpenAPI components.schemas
 */
export type BunkerOrderItemDto = {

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

  /** Format: date-time */
  windowDeliveryTimeStart?: string;

  /** Format: date-time */
  windowDeliveryTimeEnd?: string;

  bunkerOrderItemCode?: string;

  bunkerOrderItemDisplayName?: string;

  orderItemCode?: string;

  orderItemDisplayName?: string;

  /** Format: uuid */
  bunkerOrderId?: string;

  bunkerOrderCode?: string;

  /** Format: uuid */
  bunkerTypeId?: string;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  grade?: string;

  /** Format: double */
  requestedQuantity?: number;

  /** Format: double */
  minQuantity?: number;

  /** Format: double */
  maxQuantity?: number;

  /** Format: double */
  actuallyReceivedQuantity?: number;

  /** Format: double */
  bunkerDeliveryNoteQuantity?: number;

  /** Format: double */
  fuelCostPerMetricTonInOriginalCurrency?: number;

  /** Format: double */
  fuelCostInOriginalCurrency?: number;

  /** Format: double */
  fuelCostInUSD?: number;

  /** Format: double */
  additionalCostInUSD?: number;

  /** Format: double */
  totalCostInUSD?: number;

  /** Format: double */
  totalCostPerMetricTonsInUSD?: number;

  /** Format: uuid */
  currencyExchangeRateId?: string;

  initializedBunkerLotCode?: string;

  /** Format: uuid */
  bunkerLotId?: string;

  bunkerLotCode?: string;

  bunkerLotDisplayName?: string;

  bunkerTypeCode?: string;

  status?: string;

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

  invoices?: Array<BunkerInvoiceDto>;

  /** Format: double */
  invoiceQuantity?: number;

  /** Format: double */
  invoiceFuelCostInUSD?: number;

  /** Format: double */
  invoiceAdditionalCostInUSD?: number;

  /** Format: double */
  invoiceTotalCostInUSD?: number;

  /** Format: double */
  approvedTotalCostInUSD?: number;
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
 * BunkerOverviewDto from OpenAPI components.schemas
 */
export type BunkerOverviewDto = {

  bunkerOrderItems?: Array<BunkerOrderItemDto>;

  iteneraryItemsOfVoyage?: Array<BaseIteneraryItemDto>;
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
 * ConsecutiveVoyageInfoDto from OpenAPI components.schemas
 */
export type ConsecutiveVoyageInfoDto = {

  /** Format: uuid */
  id?: string;

  code?: string;

  voyageNumber?: string;

  status?: string;

  firstIteneraryName?: string;

  lastIteneraryName?: string;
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
 * CreateVoyageFromEstimateBody from OpenAPI components.schemas
 */
export type CreateVoyageFromEstimateBody = {

  /** Format: uuid */
  id?: string;

  operationType?: string;

  /** Format: uuid */
  consecutiveToVoyageId?: string;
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
 * EstimateCrudDtoApiResponse from OpenAPI components.schemas
 */
export type EstimateCrudDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EstimateCrudDto;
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
 * EstimateItineraryReducedDto from OpenAPI components.schemas
 */
export type EstimateItineraryReducedDto = {

  /** Format: uuid */
  portId?: string;

  portName?: string;

  countryCode?: string;

  reasonForVisit?: string;

  /** Format: int32 */
  itemNumber?: number;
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
 * EstimateProfitAndLossReducedDto from OpenAPI components.schemas
 */
export type EstimateProfitAndLossReducedDto = {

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

  /** Format: double */
  totalProfitValue?: number;

  /** Format: double */
  voyageResultValue?: number;

  /** Format: double */
  voyageExpenseValue?: number;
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
 * ItineraryDetailDto from OpenAPI components.schemas
 */
export type ItineraryDetailDto = {

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  voyageName?: string;

  voyageNumber?: string;

  /** Format: uuid */
  portId?: string;

  /** Format: uuid */
  departureId?: string;

  portName?: string;

  timeZone?: string;

  /** Format: double */
  timeZoneOffset?: number;

  countryCode?: string;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longtitude?: number;

  /** Format: date-time */
  arrivalTime?: string;

  /** Format: date-time */
  departureTime?: string;

  /** Format: date-time */
  berthTime?: string;

  /** Format: date-time */
  unBerthTime?: string;

  /** Format: double */
  speedInKnots?: number;

  reasonForVisit?: string;

  /** Format: uuid */
  destinationId?: string;

  /** Format: uuid */
  destinationPortId?: string;

  destinationPortName?: string;

  /** Format: int32 */
  destinationPortNumber?: number;

  destinationTimeZone?: string;

  /** Format: double */
  destinationTimeZoneOffset?: number;

  /** Format: double */
  destinationLattitude?: number;

  /** Format: double */
  destinationLongtitude?: number;

  destinationCountryCode?: string;

  /** Format: date-time */
  destinationArriveTime?: string;

  /** Format: date-time */
  destinationDepartureTime?: string;

  /** Format: date-time */
  destinationBerthTime?: string;

  /** Format: date-time */
  destinationUnBerthTime?: string;

  /** Format: double */
  destinationSpeedInKnots?: number;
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
 * MessageAttributesObject from OpenAPI components.schemas
 */
export type MessageAttributesObject = {

  bcc?: Array<string>;

  bodyHtml?: string;

  bodyText?: string;

  cc?: Array<string>;

  from?: Array<string>;

  fromEmail?: string;

  fromName?: string;

  hasAttachment?: boolean;

  inReplyTo?: string;

  messageId?: string;

  references?: string;

  subject?: string;

  to?: Array<string>;

  /** Format: date-time */
  receivedAt?: string;

  /** Format: date-time */
  sendAt?: string;
};

/**
 * MessageType from OpenAPI components.schemas
 */
export type MessageType = 'Error' | 'Warning';

/**
 * MinimalVoyageDto from OpenAPI components.schemas
 */
export type MinimalVoyageDto = {

  /** Format: uuid */
  id?: string;

  code?: string;

  voyageNumber?: string;

  status?: string;

  isCommenced?: boolean;

  isCompleted?: boolean;

  isClosed?: boolean;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  /** Format: double */
  dwtSummerInMetricTons?: number;

  /** Format: double */
  tceValue?: number;

  /** Format: double */
  netVoyageDaysValue?: number;

  /** Format: double */
  totalProfitValue?: number;
};

/**
 * MinimalVoyageDtoApiResponse from OpenAPI components.schemas
 */
export type MinimalVoyageDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: MinimalVoyageDto;
};

/**
 * OccupiedByEntityRecord from OpenAPI components.schemas
 */
export type OccupiedByEntityRecord = {

  /** Format: uuid */
  shipmentId?: string;

  /** Format: uuid */
  itineraryItemId?: string;

  /** Format: uuid */
  entityId?: string;

  type?: string;
};

/**
 * OccupiedByEntityRecordIEnumerableApiResponse from OpenAPI components.schemas
 */
export type OccupiedByEntityRecordIEnumerableApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<OccupiedByEntityRecord>;
};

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
 * ProfitAndLossCompareItemDto from OpenAPI components.schemas
 */
export type ProfitAndLossCompareItemDto = {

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

  /** Format: double */
  estimate?: number;

  /** Format: double */
  actual?: number;

  /** Format: double */
  invoiced?: number;

  /** Format: double */
  posted?: number;

  /** Format: double */
  cashed?: number;

  stage?: string;

  category?: string;

  categoryPosition?: string;

  portName?: string;

  bunkerTypeCode?: string;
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
 * ProfitAndLossItemDtoPagedResult from OpenAPI components.schemas
 */
export type ProfitAndLossItemDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<ProfitAndLossItemDto>;
};

/**
 * ProfitAndLossItemDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type ProfitAndLossItemDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: ProfitAndLossItemDtoPagedResult;
};

/**
 * Request from OpenAPI components.schemas
 */
export type Request = {

  bodyData?: BunkerOrderCrudDto;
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
 * SednaLinksObject from OpenAPI components.schemas
 */
export type SednaLinksObject = {

  self?: string;

  related?: string;

  next?: string;

  links?: SednaLinksObject;

  attributes?: MessageAttributesObject;
};

/**
 * SednaMessageResponse from OpenAPI components.schemas
 */
export type SednaMessageResponse = {

  id?: string;

  type?: string;

  attributes?: MessageAttributesObject;

  links?: SednaLinksObject;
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
 * VoyageCrudDto from OpenAPI components.schemas
 */
export type VoyageCrudDto = {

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

  previousVoyageInfo?: ConsecutiveVoyageInfoDto;

  nextVoyageInfo?: ConsecutiveVoyageInfoDto;

  isConsecutiveVoyage?: boolean;

  isVoyageBackgroundRunning?: boolean;

  voyageNumber?: string;

  code?: string;

  remarks?: string;

  operationType?: string;

  status?: string;

  previousStatus?: string;

  isCommenced?: boolean;

  isCompleted?: boolean;

  isClosed?: boolean;

  profitAndLoss?: VoyageProfitAndLossDto;

  /** Format: uuid */
  estimateId?: string;

  estimateProfitAndLost?: EstimateProfitAndLostDto;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  /** Format: double */
  speed?: number;

  /** Format: uuid */
  tcoId?: string;

  tco?: TcoDto;

  shipments?: Array<ShipmentDto>;

  iteneraryItems?: Array<VoyageIteneraryItemDto>;

  profitAndLossItems?: Array<ProfitAndLossItemDto>;

  invoicedProfitAndLossItems?: Array<ProfitAndLossItemDto>;

  /** Format: uuid */
  operatorId?: string;

  /** Format: uuid */
  charteringBrokerId?: string;

  voyagePersonsInCharge?: Array<VoyagePersonInChargeDto>;

  note?: string;

  estimateIteneraryItems?: Array<EstimateIteneraryItemDto>;

  /** Format: double */
  weatherFactorInPercents?: number;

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

  bunkerLots?: Array<BunkerLotBaseDto>;

  bunkerRobs?: Array<BunkerRob>;

  /** Format: uuid */
  openingPositionPortId?: string;

  openingTimeZone?: string;

  /** Format: uuid */
  repositionPortId?: string;

  repositionTimeZone?: string;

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
 * VoyageCrudDtoApiResponse from OpenAPI components.schemas
 */
export type VoyageCrudDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: VoyageCrudDto;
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
 * VoyageEstimateLinkReducedDto from OpenAPI components.schemas
 */
export type VoyageEstimateLinkReducedDto = {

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

  isPrimary?: boolean;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  estimateId?: string;

  estimateType?: string;

  estimateCode?: string;

  estimateName?: string;

  /** Format: int32 */
  versionNumber?: number;

  /** Format: uuid */
  vesselId?: string;

  vesselImoNumber?: string;

  vesselName?: string;

  counterparties?: Array<string>;

  shipments?: Array<string>;

  itineraryItems?: Array<EstimateItineraryReducedDto>;

  calculationNote?: string;

  /** Format: date-time */
  estimateCreatedOn?: string;

  estimateCreatedById?: string;

  estimateCreatedByName?: string;

  /** Format: date-time */
  estimateModifiedOn?: string;

  estimateModifiedById?: string;

  estimateModifiedByName?: string;
};

/**
 * VoyageEstimateReducedDto from OpenAPI components.schemas
 */
export type VoyageEstimateReducedDto = {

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

  estimateCode?: string;

  estimateName?: string;

  profitAndLost?: EstimateProfitAndLossReducedDto;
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
 * VoyageIteneraryItemReducedDto from OpenAPI components.schemas
 */
export type VoyageIteneraryItemReducedDto = {

  /** Format: uuid */
  portId?: string;

  portName?: string;

  countryCode?: string;

  reasonForVisit?: string;

  /** Format: date-time */
  timeOfArrival?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  isVesselArrived?: boolean;

  tradeAreaOfficeName?: string;

  /** Format: int32 */
  itemNumber?: number;
};

/**
 * VoyageIteneraryItemSearchDto from OpenAPI components.schemas
 */
export type VoyageIteneraryItemSearchDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  previousId?: string;

  /** Format: uuid */
  nextId?: string;

  /** Format: uuid */
  voyageId?: string;

  /** Format: uuid */
  portId?: string;

  portName?: string;

  countryCode?: string;

  unLoCode?: string;

  timeZone?: string;

  /** Format: double */
  timeZoneOffset?: number;

  isMainItem?: boolean;

  isVesselArrived?: boolean;

  /** Format: date-time */
  timeOfArrival?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  /** Format: date-time */
  timeOfBerth?: string;

  /** Format: date-time */
  timeOfUnBerth?: string;

  reasonForVisit?: string;

  isLocked?: boolean;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longtitude?: number;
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

/**
 * VoyagePersonInChargeReduceDto from OpenAPI components.schemas
 */
export type VoyagePersonInChargeReduceDto = {

  userId?: string;

  fullName?: string;
};

/**
 * VoyageProfitAndLossCompareDto from OpenAPI components.schemas
 */
export type VoyageProfitAndLossCompareDto = {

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

  remarks?: string;

  status?: VoyageStatusEnum;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VesselDto;

  /** Format: double */
  speed?: number;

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

  profitAndLosses?: Array<VoyageProfitAndLossWithStageDto>;

  profitAndLossItems?: Array<ProfitAndLossCompareItemDto>;
};

/**
 * VoyageProfitAndLossCompareDtoApiResponse from OpenAPI components.schemas
 */
export type VoyageProfitAndLossCompareDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: VoyageProfitAndLossCompareDto;
};

/**
 * VoyageProfitAndLossDto from OpenAPI components.schemas
 */
export type VoyageProfitAndLossDto = {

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
  voyageId?: string;
};

/**
 * VoyageProfitAndLossReducedDto from OpenAPI components.schemas
 */
export type VoyageProfitAndLossReducedDto = {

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

  /** Format: double */
  totalProfitValue?: number;

  /** Format: double */
  voyageResultValue?: number;

  /** Format: double */
  voyageExpenseValue?: number;
};

/**
 * VoyageProfitAndLossWithStageDto from OpenAPI components.schemas
 */
export type VoyageProfitAndLossWithStageDto = {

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
  voyageId?: string;

  voyageProfitAndLossStage?: string;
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
 * VoyageReducedDto from OpenAPI components.schemas
 */
export type VoyageReducedDto = {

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

  voyageNumber?: string;

  status?: string;

  operationType?: string;

  profitAndLoss?: VoyageProfitAndLossReducedDto;

  /** Format: uuid */
  estimateId?: string;

  estimate?: VoyageEstimateReducedDto;

  /** Format: uuid */
  vesselId?: string;

  vessel?: VoyageVesselReducedDto;

  shipments?: Array<VoyageShipmentReducedDto>;

  iteneraryItems?: Array<VoyageIteneraryItemReducedDto>;

  /** Format: uuid */
  operatorId?: string;

  operatorName?: string;

  /** Format: uuid */
  charteringBrokerId?: string;

  charteringBrokerName?: string;

  note?: string;

  /** Format: uuid */
  regionalOperatorLoadingId?: string;

  regionalOperatorLoadingName?: string;

  /** Format: uuid */
  regionalOperatorDischargingId?: string;

  regionalOperatorDischargingName?: string;

  /** Format: uuid */
  marineAccountantId?: string;

  marineAccountantName?: string;

  /** Format: uuid */
  documentorId?: string;

  documentorName?: string;

  voyagePersonsInCharge?: Array<VoyagePersonInChargeReduceDto>;
};

/**
 * VoyageReducedDtoPagedResult from OpenAPI components.schemas
 */
export type VoyageReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<VoyageReducedDto>;
};

/**
 * VoyageReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type VoyageReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: VoyageReducedDtoPagedResult;
};

/**
 * VoyageRemarkDto from OpenAPI components.schemas
 */
export type VoyageRemarkDto = {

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

  remark?: string;
};

/**
 * VoyageRemarkDtoApiResponse from OpenAPI components.schemas
 */
export type VoyageRemarkDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: VoyageRemarkDto;
};

/**
 * VoyageRemarkDtoPagedResult from OpenAPI components.schemas
 */
export type VoyageRemarkDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<VoyageRemarkDto>;
};

/**
 * VoyageRemarkDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type VoyageRemarkDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: VoyageRemarkDtoPagedResult;
};

/**
 * VoyageRemarkSearchDto from OpenAPI components.schemas
 */
export type VoyageRemarkSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * VoyageSearchDto from OpenAPI components.schemas
 */
export type VoyageSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * VoyageShipmentReducedDto from OpenAPI components.schemas
 */
export type VoyageShipmentReducedDto = {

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

  shipmentNumber?: string;

  confirmShipmentNumber?: string;

  shipmentName?: string;

  /** Format: uuid */
  counterPartyId?: string;

  counterPartyName?: string;

  tradeArea?: string;

  tradeAreaOfficeName?: string;
};

/**
 * VoyageStatusEnum from OpenAPI components.schemas
 */
export type VoyageStatusEnum = 'Scheduled' | 'Commenced' | 'Completed' | 'Closed';

/**
 * VoyageVesselReducedDto from OpenAPI components.schemas
 */
export type VoyageVesselReducedDto = {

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

  vesselName?: string;

  vesselCode?: string;

  /** Format: uuid */
  vesselTypeId?: string;

  vesselCategory?: string;

  vesselTypeCode?: string;
};
