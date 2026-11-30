import { Token } from "@/shared/types/auth/authSession.types";
import { fullApiServerUrl } from "@/shared/constants/url/server/ServerUrl";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { isApiErrorResponse } from "@/shared/types/type-guards/isApiErrorResponse";
import { handleApiErrorCodeInterceptor } from "./interceptors/errorCodeInterceptor";

export interface MakeRequestOptions<TData = unknown> {
  endpoint: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  data?: TData;
  token?: Token;
  queryParams?: Record<string, string | number | boolean | Array<string | number | boolean> | undefined>;
  pathParams?: string;
  arrayFormat?: "repeat" | "comma";
  headers?: Record<string, string>;
  // "omit" manda a requisição sem o cookie de sessão (a API pública responde como anônimo)
  credentials?: RequestCredentials;
}

const makeHeaders = (token?: Token, extraHeaders?: Record<string, string>): HeadersInit => {
  const headers: HeadersInit = {
    ...extraHeaders,
    "Content-Type": "application/json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

export const makeRequest = async <T = unknown>(
  options: MakeRequestOptions
): Promise<T> => {
  const {
    endpoint,
    method = "GET",
    data,
    token,
    queryParams,
    pathParams,
    arrayFormat = "repeat",
    headers,
    credentials = "include",
  } = options;

  let url = pathParams
    ? `${fullApiServerUrl}/${endpoint}/${pathParams}`
    : `${fullApiServerUrl}/${endpoint}`;

if (queryParams) {
    const query = new URLSearchParams();

    Object.entries(queryParams).forEach(([key, value]) => {
      if (value === undefined) return;

      // array handling
      if (Array.isArray(value)) {
        const format = arrayFormat ?? "repeat";

        if (format === "repeat") {
          // query params repetidos (exemplo: ?id=a&id=b)
          value.forEach((v) => {
            if (v !== undefined && v !== null) query.append(key, String(v));
          });
        } else {
          // comma query params (exemplo: ?id=a,b)
          query.append(key, value.map((v) => String(v)).join(","));
        }
      } else {
        query.append(key, String(value));
      }
    });

    url += `?${query.toString()}`;
  }

  const res = await fetch(url, {
    method,
    headers: makeHeaders(token, headers),
    credentials,
    body: method !== "GET" && data ? JSON.stringify(data) : undefined,
  });

  const contentType = res.headers.get("content-type");

  let resData: unknown = null;

  try {
    if (contentType && contentType.includes("application/json")) {
      resData = await res.json();
    } else {
      const text = await res.text();
      console.warn("Resposta não-JSON recebida:", text);
      throw new DefaultRequestError(
        `Resposta inesperada do servidor (${res.status})`,
        res.status
      );
    }
  } catch (parseError) {
    console.error("Erro ao fazer parse da resposta:", parseError);
    throw new DefaultRequestError(
      `Erro ao interpretar resposta do servidor (${res.status})`,
      res.status
    );
  }

  if (!res.ok) {
    if (isApiErrorResponse(resData)) {
      const message = resData.error || resData.message || `Erro ${res.status}`;

      const code = resData.code;

    if (code) {
      // Interceptador para verificar código de erro
      handleApiErrorCodeInterceptor(code);
    }

      throw new DefaultRequestError(message, res.status, resData.data, code);
    } else {
      throw new DefaultRequestError(`Erro ${res.status}`, res.status);
    }
  }

  return resData as T;
};
