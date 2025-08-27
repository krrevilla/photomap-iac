export enum ErrorName {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  RESOURCE_NOT_FOUND = 'RESOURCE_NOT_FOUND',
  INVALID_REQUEST = 'INVALID_REQUEST',
  DUPLICATE_RESOURCE = 'DUPLICATE_RESOURCE',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  ACCESS_FORBIDDEN = 'ACCESS_FORBIDDEN',
  UNAUTHORIZED = 'UNAUTHORIZED'
}

const errorCode: Record<ErrorName, string> = {
  [ErrorName.INTERNAL_SERVER_ERROR]: 'E0001',
  [ErrorName.VALIDATION_ERROR]: 'E0002',
  [ErrorName.RESOURCE_NOT_FOUND]: 'E0003',
  [ErrorName.INVALID_REQUEST]: 'E0004',
  [ErrorName.DUPLICATE_RESOURCE]: 'E0005',
  [ErrorName.ACCESS_FORBIDDEN]: 'E0006',
  [ErrorName.UNAUTHORIZED]: 'E0007',
};

type MultiValidationError = {
  id?: unknown;
  index: number;
  errors: ValidationError[];
};

type ValidationError = {
  field: string;
  message: string;
};

type ApiErrorResponse = {
  status: number;
  message: string;
  errorName: string;
  errorCode: string;
  details?: string;
  validations?: MultiValidationError[] | ValidationError[];
  debug?: string;
};

export class ApiError extends Error {
  status: number;
  errorName: ErrorName;
  message: string;
  details?: string;
  validations?: MultiValidationError[] | ValidationError[];
  debug: string;

  constructor({
    status = 500,
    errorName,
    message,
    details,
    validations,
    debug,
  }: {
    status: number;
    errorName: ErrorName;
    message: string;
    details?: string;
    validations?: MultiValidationError[] | ValidationError[];
    debug?: string;
  }) {
    super(message);
    this.status = status;
    this.errorName = errorName;
    this.message = message;
    this.details = details;
    this.validations = validations;
    this.debug = debug || '';
  }

  toResponse() {
    const errorResponse: ApiErrorResponse = {
      status: this.status,
      errorName: this.errorName,
      errorCode: errorCode[this.errorName],
      message: this.message,
      details: this.details,
      validations: this.validations,
    };

    return errorResponse;
  }
}
