/**
 * Routing Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

/**
 * DataLoyRoutesDto from OpenAPI components.schemas
 */
export type DataLoyRoutesDto = {

  info?: Info;

  paths?: Array<Path>;

  endpoint?: string;
};

/**
 * DataLoyRoutesDtoApiResponse from OpenAPI components.schemas
 */
export type DataLoyRoutesDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: DataLoyRoutesDto;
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
 * Snapped_Points from OpenAPI components.schemas
 */
export type Snapped_Points = {

  coordinates?: Array<Array<number>>;
};
