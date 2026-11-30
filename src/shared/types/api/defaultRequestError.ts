import { ErrorCode } from "./errorCode.types";

export class DefaultRequestError extends Error {
  status: number;
  code?: ErrorCode;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown, code?: ErrorCode) {
    super(message);
    this.name = "DefaultRequestError";
    this.status = status;
    this.data = data;
    this.code = code;
  }
}
