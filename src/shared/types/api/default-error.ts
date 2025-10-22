export class DefaultRequestError extends Error {
  status: number;
  data?: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = "DefaultRequestError";
    this.status = status;
    this.data = data;
  }
}