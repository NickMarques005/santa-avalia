import { DefaultRequestError } from "../api/defaultRequestError";

export const isDefaultRequestError = (error: unknown): error is DefaultRequestError => {
  return error instanceof DefaultRequestError;
};