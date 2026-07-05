export interface Response<T, M = undefined> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  type?: string;
  meta?: M;
}
