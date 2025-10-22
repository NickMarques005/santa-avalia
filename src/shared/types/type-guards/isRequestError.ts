import { DefaultRequestError } from "../api/default-error";

export const isDefaultRequestError = (error: unknown): error is DefaultRequestError => {
  return error instanceof DefaultRequestError;
};