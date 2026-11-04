import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

// Erros da área pública (`/api/public/**`): a API nunca responde 401 e usa 404 genérico para evento/projeto
// inexistente, rascunho, privado, arquivado, escondido ou slug inválido (indistinguíveis de propósito);
// 429 = rate limit (120/min por IP).
export type PublicErrorKind = "not_found" | "rate_limited" | "generic";

export const getPublicErrorKind = (error: unknown): PublicErrorKind => {
  if (!isDefaultRequestError(error)) return "generic";
  if (error.status === 404) return "not_found";
  if (error.status === 429) return "rate_limited";
  return "generic";
};

// `retry` das queries públicas: 404 e 429 não adiantam repetir (a 2ª tentativa só gasta o rate limit);
// o resto (rede/5xx) tenta até 2 vezes, como o padrão do `useRequestQuery`.
export const shouldRetryPublicRequest = (failureCount: number, error: unknown): boolean =>
  getPublicErrorKind(error) === "generic" && failureCount < 2;
