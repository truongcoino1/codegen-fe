/**
 * Vesselreport Types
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
 * DeleteVesselReportDto from OpenAPI components.schemas
 */
export type DeleteVesselReportDto = {

  vesselReportIds?: Array<string>;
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
 * ImportWfosVesselReportDto from OpenAPI components.schemas
 */
export type ImportWfosVesselReportDto = {

  /** Format: uuid */
  voyageId?: string;

  source?: string;

  ignoreWaitTime?: boolean;
};

/**
 * TimeZoneResponseDto from OpenAPI components.schemas
 */
export type TimeZoneResponseDto = {

  timeZone?: string;

  /** Format: double */
  offset?: number;

  displayName?: string;
};

/**
 * VesselReportBunkerConsumptionDto from OpenAPI components.schemas
 */
export type VesselReportBunkerConsumptionDto = {

  /** Format: uuid */
  id?: string;

  /** Format: int32 */
  itemNumber?: number;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  /** Format: double */
  totalConsumptionInMetricTons?: number;

  /** Format: double */
  remainingAmountInMetricTons?: number;

  /** Format: double */
  previousAmountInMetricTons?: number;

  /** Format: double */
  auxEngineConsumptionInMetricTons?: number;

  /** Format: double */
  mainEngineConsumptionInMetricTons?: number;

  remarks?: string;

  wfosBunkerLotId?: string;

  /** Format: uuid */
  voyageBunkerLotId?: string;

  /** Format: double */
  receivedAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfReceival?: string;

  isNewReceival?: boolean;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;
};

/**
 * VesselReportBunkerReceivalDto from OpenAPI components.schemas
 */
export type VesselReportBunkerReceivalDto = {

  /** Format: uuid */
  id?: string;

  /** Format: int32 */
  itemNumber?: number;

  /** Format: uuid */
  bunkerTypeId?: string;

  bunkerTypeCode?: string;

  wfosBunkerLotId?: string;

  /** Format: uuid */
  voyageBunkerLotId?: string;

  /** Format: double */
  receivedAmountInMetricTons?: number;

  /** Format: date-time */
  dateOfReceival?: string;

  bioBlendOptions?: Array<BioBlendOptionDataStruct>;
};

/**
 * VesselReportCrudDto from OpenAPI components.schemas
 */
export type VesselReportCrudDto = {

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
  orphanedDestinationId?: string;

  /** Format: uuid */
  orphanedIteneraryItemId?: string;

  needReApproval?: boolean;

  bunkerConsumptions?: Array<VesselReportBunkerConsumptionDto>;

  bunkerReceivals?: Array<VesselReportBunkerReceivalDto>;

  vesselName?: string;

  /** Format: uuid */
  vesselId?: string;

  voyageNumber?: string;

  /** Format: uuid */
  voyageId?: string;

  approveDisabled?: boolean;

  reportType?: string;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longtitude?: number;

  timeZone?: string;

  /** Format: double */
  timeZoneOffset?: number;

  /** Format: date-time */
  timeOfReport?: string;

  /** Format: double */
  calculatedDistanceTravelledInSeaMiles?: number;

  /** Format: double */
  calculatedEcaDistanceTravelledInSeaMiles?: number;

  /** Format: double */
  calculatedDistanceRemainingInSeaMiles?: number;

  /** Format: double */
  calculatedEcaDistanceRemainingInSeaMiles?: number;

  /** Format: double */
  calculatedSpeedTravelledInKnots?: number;

  /** Format: double */
  calculatedSpeedForRemainingDistanceInKnots?: number;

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

  /** Format: date-time */
  timeOfArrival?: string;

  isCurrentItemCustomPosition?: boolean;

  isDestinationItemCustomPosition?: boolean;

  /** Format: date-time */
  timeOfBerth?: string;

  /** Format: date-time */
  timeOfUnBerth?: string;

  /** Format: double */
  remainingDistanceInSeaMiles?: number;

  /** Format: double */
  speedForRemainingDistanceInKnots?: number;

  /** Format: double */
  distanceTravelledInSeaMiles?: number;

  /** Format: double */
  timeTravelledInHours?: number;

  /** Format: double */
  speedTravelledInKnots?: number;

  /** Format: double */
  speedInstructedInKnots?: number;

  /** Format: double */
  timeDifferenceInHours?: number;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  /** Format: uuid */
  iteneraryItemPortId?: string;

  iteneraryItemName?: string;

  /** Format: int32 */
  iteneraryItemNumber?: number;

  iteneraryItemTimeZone?: string;

  /** Format: double */
  iteneraryItemTimeZoneOffset?: number;

  /** Format: double */
  iteneraryItemLattitude?: number;

  /** Format: double */
  iteneraryItemLongtitude?: number;

  portCallCode?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  isApproved?: boolean;

  isImportedFromWfos?: boolean;

  /** Format: uuid */
  wfosMetaDataId?: string;

  wfosMetaDataType?: string;

  /** Format: int32 */
  wfosMetaDataVersionNumber?: number;

  wfosComment?: string;
};

/**
 * VesselReportReducedDto from OpenAPI components.schemas
 */
export type VesselReportReducedDto = {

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
  orphanedDestinationId?: string;

  /** Format: uuid */
  orphanedIteneraryItemId?: string;

  needReApproval?: boolean;

  bunkerConsumptions?: Array<VesselReportBunkerConsumptionDto>;

  bunkerReceivals?: Array<VesselReportBunkerReceivalDto>;

  vesselName?: string;

  /** Format: uuid */
  vesselId?: string;

  voyageNumber?: string;

  /** Format: uuid */
  voyageId?: string;

  approveDisabled?: boolean;

  reportType?: string;

  /** Format: double */
  lattitude?: number;

  /** Format: double */
  longtitude?: number;

  timeZone?: string;

  /** Format: double */
  timeZoneOffset?: number;

  /** Format: date-time */
  timeOfReport?: string;

  /** Format: double */
  calculatedDistanceTravelledInSeaMiles?: number;

  /** Format: double */
  calculatedEcaDistanceTravelledInSeaMiles?: number;

  /** Format: double */
  calculatedDistanceRemainingInSeaMiles?: number;

  /** Format: double */
  calculatedEcaDistanceRemainingInSeaMiles?: number;

  /** Format: double */
  calculatedSpeedTravelledInKnots?: number;

  /** Format: double */
  calculatedSpeedForRemainingDistanceInKnots?: number;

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

  /** Format: date-time */
  timeOfArrival?: string;

  isCurrentItemCustomPosition?: boolean;

  isDestinationItemCustomPosition?: boolean;

  /** Format: date-time */
  timeOfBerth?: string;

  /** Format: date-time */
  timeOfUnBerth?: string;

  /** Format: double */
  remainingDistanceInSeaMiles?: number;

  /** Format: double */
  speedForRemainingDistanceInKnots?: number;

  /** Format: double */
  distanceTravelledInSeaMiles?: number;

  /** Format: double */
  timeTravelledInHours?: number;

  /** Format: double */
  speedTravelledInKnots?: number;

  /** Format: double */
  speedInstructedInKnots?: number;

  /** Format: double */
  timeDifferenceInHours?: number;

  /** Format: uuid */
  voyageIteneraryItemId?: string;

  /** Format: uuid */
  iteneraryItemPortId?: string;

  iteneraryItemName?: string;

  /** Format: int32 */
  iteneraryItemNumber?: number;

  iteneraryItemTimeZone?: string;

  /** Format: double */
  iteneraryItemTimeZoneOffset?: number;

  /** Format: double */
  iteneraryItemLattitude?: number;

  /** Format: double */
  iteneraryItemLongtitude?: number;

  portCallCode?: string;

  /** Format: date-time */
  timeOfDeparture?: string;

  isApproved?: boolean;

  isImportedFromWfos?: boolean;

  /** Format: uuid */
  wfosMetaDataId?: string;

  wfosMetaDataType?: string;

  /** Format: int32 */
  wfosMetaDataVersionNumber?: number;

  wfosComment?: string;
};

/**
 * VesselReportReducedDtoPagedResult from OpenAPI components.schemas
 */
export type VesselReportReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<VesselReportReducedDto>;
};
