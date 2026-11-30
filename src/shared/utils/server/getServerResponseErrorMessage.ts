
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { isApiErrorResponse } from "@/shared/types/type-guards/isApiErrorResponse";

export default function getRequestErrorMessage(err: unknown): string {
  const anyErr = err as unknown;

  // DefaultRequestError lançado pelo makeRequest
  if (anyErr instanceof DefaultRequestError) {
    // prioridade: message já construída pelo makeRequest
    if (anyErr.message) return String(anyErr.message);

    // tentar extrair de anyErr.data caso haja
    if (anyErr.data) {
      if (typeof anyErr.data === "string") return anyErr.data;
      if (isApiErrorResponse(anyErr.data)) {
        return anyErr.data.error ?? anyErr.data.message ?? String(anyErr.data);
      }
      const data = anyErr.data as { message?: unknown; error?: unknown };
      if (typeof data.message === "string") return data.message;
      if (typeof data.error === "string") return data.error;
    }

    return `Erro (${anyErr.status ?? "desconhecido"})`;
  }

  // Axios-like / fetch custom responses (fallbacks)
  if (isApiErrorResponse(anyErr)) {
    return anyErr.error ?? anyErr.message ?? "Erro no servidor";
  }

  if (err instanceof Error && err.message) return err.message;

  try {
    return JSON.stringify(anyErr);
  } catch {
    return String(anyErr ?? "Erro desconhecido");
  }
}