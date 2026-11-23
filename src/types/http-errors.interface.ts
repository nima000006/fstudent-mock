/* eslint-disable @typescript-eslint/no-empty-object-type */
interface Problem {
  title: string;
  status: number;
  message?: string;
  errors?: Record<string, string[]>;
}

interface BadRequestError extends Problem {}

interface UnauthorizedError extends Problem {}

interface ValidationError extends Problem {}

interface NotFoundError extends Problem {}

interface NotIdentifiedProfileError extends Problem {}

interface UnhandledException extends Problem {}

interface NetworkError extends Problem {}

type ApiError =
  | BadRequestError
  | NetworkError
  | NotFoundError
  | UnhandledException
  | UnauthorizedError
  | ValidationError
  | NotIdentifiedProfileError;

export type {
  Problem,
  BadRequestError,
  UnauthorizedError,
  ValidationError,
  NotFoundError,
  UnhandledException,
  NetworkError,
  ApiError,
  NotIdentifiedProfileError,
};
