import {
  ApiError,
  BadRequestError,
  NetworkError,
  NotFoundError,
  NotIdentifiedProfileError,
  UnauthorizedError,
  UnhandledException,
  ValidationError,
} from "@/types/http-errors.interface";

export type ApiErrorHandler = ({
  errorData,
  error,
}: {
  errorData: ApiError;
  error: unknown;
}) => void;

export const badRequestErrorStrategy: ApiErrorHandler = ({ errorData }) => {
  throw {
    ...errorData,
  } as BadRequestError;
};

export const validationErrorStrategy: ApiErrorHandler = ({ errorData }) => {
  // debugger;
  throw { ...errorData } as ValidationError;
};

export const notFoundErrorStrategy: ApiErrorHandler = ({ errorData }) => {
  throw { ...errorData, message: "service not found" } as NotFoundError;
};

export const unIdentifiedUser: ApiErrorHandler = ({ errorData }) => {
  throw {
    ...errorData,
    message: "profile not complete",
  } as NotIdentifiedProfileError;
};

export const unauthorizedErrorStrategy: ApiErrorHandler = ({ errorData }) => {
  throw {
    ...errorData,
    message: "unauthorize access",
  } as UnauthorizedError;
};

export const unhandledExceptionStrategy: ApiErrorHandler = ({ errorData }) => {
  throw { ...errorData, message: "server error" } as UnhandledException;
};

export const networkErrorStrategy = () => {
  throw { message: "network error" } as NetworkError;
};

/**
 * Error handler map for different HTTP status codes
 * Note: 401 is intentionally not included here as it's handled in the
 * http-service interceptor to enable token refresh and retry logic
 */
export const errorHandler: Record<number, ApiErrorHandler> = {
  400: ({ errorData, error }) =>
    (errorData.errors ? validationErrorStrategy : badRequestErrorStrategy)({
      errorData,
      error,
    }),
  // 401: Handled in http-service interceptor with token refresh and retry
  403: unauthorizedErrorStrategy,
  404: notFoundErrorStrategy,
  428: unIdentifiedUser,
  500: unhandledExceptionStrategy,
};
