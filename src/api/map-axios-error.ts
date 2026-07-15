import { isAxiosError } from 'axios';
import { ApiError } from './types/api-error';

export function mapAxiosError(error: unknown): ApiError {
  if (!isAxiosError(error)) {
    return new ApiError('An unexpected error occurred.');
  }

  if (!error.response) {
    return new ApiError('Unable to connect to the server.');
  }

  return new ApiError(
    error.response.data?.message ?? 'Request failed.',
    error.response.status,
    error.response.data?.code,
  );
}
