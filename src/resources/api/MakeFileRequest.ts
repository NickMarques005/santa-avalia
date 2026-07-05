import { fullApiServerUrl } from "@/shared/constants/url/server/ServerUrl";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { isApiErrorResponse } from "@/shared/types/type-guards/isApiErrorResponse";
import { handleApiErrorCodeInterceptor } from "@/resources/api/interceptors/errorCodeInterceptor";

export interface MakeFileRequestOptions {
  endpoint: string;
  method?: "POST" | "PUT" | "PATCH" | "DELETE";
  // FormData para upload, undefined para DELETE sem body
  body?: FormData;
  queryParams?: Record<string, string | undefined>;
}

/**
 * Equivalente ao makeRequest mas para requisições de arquivo (multipart/form-data).
 *
 * Diferença principal: NÃO define Content-Type no header.
 * O browser precisa calcular o boundary do multipart automaticamente —
 * se Content-Type for setado manualmente, o boundary fica errado
 * e o servidor não consegue fazer o parse do arquivo.
 *
 * Usado para: upload de imagens, upload de arquivos de relatório (PDF, XLSX, CSV),
 * qualquer requisição que envolva FormData.
 */
export const makeFileRequest = async <T = unknown>(
  options: MakeFileRequestOptions,
): Promise<T> => {
  const { endpoint, method = "POST", body, queryParams } = options;

  let url = `${fullApiServerUrl}/${endpoint}`;

  if (queryParams) {
    const query = new URLSearchParams();
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined) query.append(key, value);
    });
    const queryString = query.toString();
    if (queryString) url += `?${queryString}`;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      credentials: "include", // envia session cookie Firebase
      // sem headers — browser define Content-Type: multipart/form-data + boundary
      body,
    });
  } catch (fetchErr) {
    console.error("[makeFileRequest] erro de rede:", { endpoint, fetchErr });
    throw new DefaultRequestError("Erro de conexão com o servidor", 0);
  }

  const contentType = response.headers.get("content-type");

  let resData: unknown = null;
  try {
    if (contentType?.includes("application/json")) {
      resData = await response.json();
    } else if (
      response.status === 204 ||
      response.headers.get("content-length") === "0"
    ) {
      // sem body (ex: DELETE bem-sucedido)
      resData = null;
    } else {
      const text = await response.text();
      console.warn("[makeFileRequest] resposta não-JSON:", text);
      throw new DefaultRequestError(
        `Resposta inesperada do servidor (${response.status})`,
        response.status,
      );
    }
  } catch (parseErr) {
    if (parseErr instanceof DefaultRequestError) throw parseErr;
    throw new DefaultRequestError(
      `Erro ao interpretar resposta do servidor (${response.status})`,
      response.status,
    );
  }

  if (!response.ok) {
    if (isApiErrorResponse(resData)) {
      const message =
        resData.error || resData.message || `Erro ${response.status}`;
      const code = resData.code;
      if (code) handleApiErrorCodeInterceptor(code);
      throw new DefaultRequestError(
        message,
        response.status,
        resData.data,
        code,
      );
    }
    throw new DefaultRequestError(`Erro ${response.status}`, response.status);
  }

  return resData as T;
};
