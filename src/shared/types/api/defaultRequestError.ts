import { ErrorCode } from "./errorCode.types";

export class DefaultRequestError extends Error {
  status: number;
  code?: ErrorCode;
  data?: any;

  constructor(message: string, status: number, data?: any, code?: ErrorCode) {
    super(message);
    this.name = "DefaultRequestError";
    this.status = status;
    this.data = data;
    this.code = code;
  }
}
