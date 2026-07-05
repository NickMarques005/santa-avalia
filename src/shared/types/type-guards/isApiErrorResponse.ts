import { ErrorCode } from "@/shared/types/api/errorCode.types";

export const isApiErrorResponse = (
  data: unknown,
): data is {
  error?: string;
  message?: string;
  data?: unknown;
  code?: ErrorCode;
} => {
  return (
    typeof data === "object" &&
    data !== null &&
    ("error" in data || "message" in data)
  );
};
