export type RouteToastType = "request" | "resource" | "custom" | string;

export type RouteToastVariant = "success" | "info" | "error" | string;

export interface RouteToastPayload {
  type: RouteToastType;
  variant?: RouteToastVariant;
  message: string;
  title?: string;
  data?: unknown;
  handlerName?: string;
  targetPath?: string;
}

export type RouteToastHandler = (payload: RouteToastPayload) => void | Promise<void>;