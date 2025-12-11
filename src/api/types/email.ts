/**
 * Email Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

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
 * EmailDocumentEntity from OpenAPI components.schemas
 */
export type EmailDocumentEntity = {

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
  emailId?: string;

  email?: EmailEntity;

  messageId?: string;

  documentId?: string;

  documentName?: string;

  /** Format: float */
  documentSize?: number;
};

/**
 * EmailDto from OpenAPI components.schemas
 */
export type EmailDto = {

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

  messageId?: string;

  type?: string;

  subject?: string;

  fromName?: string;

  fromEmail?: string;

  /** Format: date-time */
  sentAt?: string;

  /** Format: date-time */
  receivedAt?: string;

  hasAttachment?: boolean;

  isIgnore?: boolean;

  bodyText?: string;

  emailMessage?: string;

  isParsed?: boolean;

  parsedJsonResult?: string;

  /** Format: date-time */
  parsedAt?: string;

  originalSubject?: string;

  /** Format: int32 */
  rootSednaEmailId?: number;

  /** Format: int32 */
  referenceSednaEmailId?: number;

  requests?: Array<RequestEntity>;

  documents?: Array<EmailDocumentEntity>;
};

/**
 * EmailDtoApiResponse from OpenAPI components.schemas
 */
export type EmailDtoApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EmailDto;
};

/**
 * EmailEntity from OpenAPI components.schemas
 */
export type EmailEntity = {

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

  messageId?: string;

  type?: string;

  subject?: string;

  fromName?: string;

  fromEmail?: string;

  /** Format: date-time */
  sentAt?: string;

  /** Format: date-time */
  receivedAt?: string;

  hasAttachment?: boolean;

  isIgnore?: boolean;

  bodyText?: string;

  emailMessage?: string;

  isParsed?: boolean;

  parsedJsonResult?: string;

  /** Format: date-time */
  parsedAt?: string;

  originalSubject?: string;

  /** Format: int32 */
  rootSednaEmailId?: number;

  /** Format: int32 */
  referenceSednaEmailId?: number;

  requests?: Array<RequestEntity>;

  documents?: Array<EmailDocumentEntity>;
};

/**
 * EmailReducedDto from OpenAPI components.schemas
 */
export type EmailReducedDto = {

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
 * EmailReducedDtoPagedResult from OpenAPI components.schemas
 */
export type EmailReducedDtoPagedResult = {

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  /** Format: int32 */
  totalCounts?: number;

  items?: Array<EmailReducedDto>;
};

/**
 * EmailReducedDtoPagedResultApiResponse from OpenAPI components.schemas
 */
export type EmailReducedDtoPagedResultApiResponse = {

  isSuccess?: boolean;

  traceId?: string;

  result?: EmailReducedDtoPagedResult;
};

/**
 * EmailSearchDto from OpenAPI components.schemas
 */
export type EmailSearchDto = {

  keySearch?: string;

  /** Format: int32 */
  currentPage?: number;

  /** Format: int32 */
  pageSize?: number;

  filters?: Array<DynamicFilter>;
};

/**
 * RequestEntity from OpenAPI components.schemas
 */
export type RequestEntity = {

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

  requestName?: string;

  /** Format: int32 */
  requestNumber?: number;

  status?: string;

  hasCreatedShipment?: boolean;

  /** Format: uuid */
  emailId?: string;

  email?: EmailEntity;

  cargoItems?: Array<string>;

  cargoItemsRaw?: string;

  cargoItemsJson?: string;

  term?: Array<string>;

  termRaw?: string;

  termJson?: string;

  currency?: string;

  /** Format: float */
  freight?: number;

  laycanRaw?: string;

  /** Format: date-time */
  laycanFrom?: string;

  /** Format: date-time */
  laycanTo?: string;

  loadingPorts?: Array<string>;

  loadingPortsRaw?: string;

  loadingPortsJson?: string;

  dischargingPorts?: Array<string>;

  dischargingPortsRaw?: string;

  dischargingPortsJson?: string;

  ports?: Array<RequestPortEntity>;

  terms?: Array<RequestTermEntity>;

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
 * RequestPortEntity from OpenAPI components.schemas
 */
export type RequestPortEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  orderId?: string;

  order?: RequestEntity;

  /** Format: uuid */
  portId?: string;

  reasonForVisit?: string;
};

/**
 * RequestTermEntity from OpenAPI components.schemas
 */
export type RequestTermEntity = {

  /** Format: uuid */
  id?: string;

  /** Format: date-time */
  createdOn?: string;

  createdById?: string;

  /** Format: date-time */
  modifiedOn?: string;

  modifiedById?: string;

  /** Format: uuid */
  orderId?: string;

  order?: RequestEntity;

  /** Format: uuid */
  termId?: string;

  /** Format: double */
  factor?: number;
};
