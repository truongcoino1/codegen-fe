/**
 * Estimates Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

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
 * ConsumptionRateDtoListApiResponse from OpenAPI components.schemas
 */
export type ConsumptionRateDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<ConsumptionRateDto>;
};

/**
 * DataLoyRoutesDto from OpenAPI components.schemas
 */
export type DataLoyRoutesDto = {

  info?: Info;

  paths?: Array<Path>;

  endpoint?: string;
};

/**
 * DataLoyRoutesDtoListApiResponse from OpenAPI components.schemas
 */
export type DataLoyRoutesDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<DataLoyRoutesDto>;
};

/**
 * Details from OpenAPI components.schemas
 */
export type Details = {

  ecadistance?: Array<EcaDistance>;

  hraDistance?: Array<HraDistance>;

  nameDetail?: Array<NameDetail>;

  snapped_points?: Snapped_Points;
};

/**
 * DistanceDetail from OpenAPI components.schemas
 */
export type DistanceDetail = {

  in_eca?: boolean;

  in_hra?: boolean;

  name?: string;

  /** Format: double */
  distance?: number;

  from?: Array<number>;

  to?: Array<number>;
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
 * EcaDistance from OpenAPI components.schemas
 */
export type EcaDistance = {

  /** Format: int32 */
  fromPoint?: number;

  /** Format: int32 */
  toPoint?: number;

  distancesDetail?: DistanceDetail;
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
 * EstimateReducedDto from OpenAPI components.schemas
 */
export type EstimateReducedDto = {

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
  originalId?: string;

  estimateCode?: string;

  estimateName?: string;

  /** Format: int32 */
  versionNumber?: number;

  status?: string;

  /** Format: double */
  weatherFactorInPercents?: number;

  purposeForEstimate?: string;

  estimateType?: string;

  calculationNote?: string;

  workSheetInfos?: Array<WorkSheetOnEstimate>;

  /** Format: uuid */
  vesselId?: string;

  vesselName?: string;

  vesselImoNumber?: string;

  vesselTypeId?: string;

  vesselCategory?: string;

  otherInformation?: string;

  remarks?: string;

  shipments?: string;

  firstLoad?: string;

  countryFirstLoad?: string;

  lastLoad?: string;

  countryLastLoad?: string;

  counterparty?: string;

  worksheet?: string;

  worksheetId?: string;

  charterer?: string;

  /** Format: date-time */
  lastUpdate?: string;

  /** Format: double */
  etsPriceInUsds?: number;

  shipmentInfos?: Array<EstimateShipmentInfo>;

  /** Format: date-time */
  openingDate?: string;

  /** Format: date-time */
  completionDate?: string;

  /** Format: double */
  totalProfitValue?: number;

  itineraryItems?: Array<EstimateItineraryReducedDto>;

  tradeAreaName?: string;

  /** Format: uuid */
  voyageId?: string;

  voyage?: VoyageReduceDto;
};

/**
 * EstimateReducedDtoPagedResult from OpenAPI components.schemas
 */
export type EstimateReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<EstimateReducedDto>;
};

/**
 * EstimateReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type EstimateReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EstimateReducedDtoPagedResult;
};

/**
 * EstimateSearchDto from OpenAPI components.schemas
 */
export type EstimateSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;

  excludedIds?: Array<string>;

  isLatestVersion?: boolean;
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
 * EstimateShipmentInfo from OpenAPI components.schemas
 */
export type EstimateShipmentInfo = {

  /** Format: uuid */
  id?: string;

  shipmentName?: string;

  colorCode?: string;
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
 * EstimateVersionDto from OpenAPI components.schemas
 */
export type EstimateVersionDto = {

  /** Format: uuid */
  id?: string;

  /** Format: uuid */
  originalId?: string;

  estimateCode?: string;

  estimateName?: string;

  /** Format: date-time */
  createdOn?: string;

  /** Format: date-time */
  modifiedOn?: string;

  /** Format: int32 */
  versionNumber?: number;
};

/**
 * EstimateVersionDtoListApiResponse from OpenAPI components.schemas
 */
export type EstimateVersionDtoListApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: Array<EstimateVersionDto>;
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
 * HraDistance from OpenAPI components.schemas
 */
export type HraDistance = {

  /** Format: int32 */
  fromPoint?: number;

  /** Format: int32 */
  toPoint?: number;

  distancesDetail?: DistanceDetail;
};

/**
 * Info from OpenAPI components.schemas
 */
export type Info = {

  copyrights?: Array<string>;

  /** Format: int32 */
  took?: number;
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
 * ItineraryRouteDto from OpenAPI components.schemas
 */
export type ItineraryRouteDto = {

  positions?: Array<RoutePosition>;

  routeSetting?: RouteSettingDto;
};

/**
 * MessageType from OpenAPI components.schemas
 */
export type MessageType = 'Error' | 'Warning';

/**
 * NameDetail from OpenAPI components.schemas
 */
export type NameDetail = {

  /** Format: int32 */
  fromPoint?: number;

  /** Format: int32 */
  toPoint?: number;

  location?: string;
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
 * Path from OpenAPI components.schemas
 */
export type Path = {

  /** Format: float */
  distance?: number;

  bbox?: Array<number>;

  points?: Points;

  details?: Details;
};

/**
 * Points from OpenAPI components.schemas
 */
export type Points = {

  coordinates?: Array<Array<number>>;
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
 * RoutePosition from OpenAPI components.schemas
 */
export type RoutePosition = {

  /** Format: uuid */
  portId?: string;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longitude?: number;
};

/**
 * RouteSettingDto from OpenAPI components.schemas
 */
export type RouteSettingDto = {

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
 * Snapped_Points from OpenAPI components.schemas
 */
export type Snapped_Points = {

  coordinates?: Array<Array<number>>;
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
 * WorkSheetOnEstimate from OpenAPI components.schemas
 */
export type WorkSheetOnEstimate = {

  /** Format: uuid */
  workSheetID?: string;

  workSheetName?: string;
};
