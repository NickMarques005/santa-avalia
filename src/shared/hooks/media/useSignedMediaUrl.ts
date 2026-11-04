import { useCallback, useEffect, useRef, useState } from "react";

export type SignedMediaUrlStatus = "idle" | "loading" | "ready" | "error";

interface SignedMediaUrl {
  url: string;
  /** Segundos de validade. */
  expiresIn: number;
}

interface UseSignedMediaUrlOptions {
  /** Considera a URL vencida esta quantidade de segundos antes do fim (evita começar a tocar com URL quase expirada). */
  refreshMarginSec?: number;
}

/**
 * URL assinada de mídia privada, pedida só quando necessária (play) e renovável: quando expira (o servidor responde
 * 403 ao próximo Range), `refresh()` busca outra. Genérico: quem chama passa o `fetchUrl` do seu endpoint.
 */
export const useSignedMediaUrl = (fetchUrl: () => Promise<SignedMediaUrl>, { refreshMarginSec = 60 }: UseSignedMediaUrlOptions = {}) => {
  const fetchRef = useRef(fetchUrl);
  fetchRef.current = fetchUrl;
  const expiresAtRef = useRef(0);
  const inFlightRef = useRef<Promise<string> | null>(null);
  const mountedRef = useRef(true);
  const [url, setUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<SignedMediaUrlStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refresh = useCallback((): Promise<string> => {
    // Dois pedidos simultâneos (ex.: erro do player + clique em "tentar de novo") compartilham a mesma requisição.
    if (inFlightRef.current) return inFlightRef.current;
    setStatus("loading");
    setError(null);
    const request = fetchRef
      .current()
      .then((result) => {
        expiresAtRef.current = Date.now() + result.expiresIn * 1000;
        if (mountedRef.current) {
          setUrl(result.url);
          setStatus("ready");
        }
        return result.url;
      })
      .catch((err: unknown) => {
        if (mountedRef.current) {
          setStatus("error");
          setError(err instanceof Error ? err.message : "Não foi possível carregar o vídeo.");
        }
        throw err;
      })
      .finally(() => {
        inFlightRef.current = null;
      });
    inFlightRef.current = request;
    return request;
  }, []);

  /** A URL atual se ainda vale; senão busca outra. */
  const getFreshUrl = useCallback((): Promise<string> => {
    if (url && Date.now() < expiresAtRef.current - refreshMarginSec * 1000) return Promise.resolve(url);
    return refresh();
  }, [url, refresh, refreshMarginSec]);

  const reset = useCallback(() => {
    expiresAtRef.current = 0;
    setUrl(null);
    setStatus("idle");
    setError(null);
  }, []);

  return { url, status, error, refresh, getFreshUrl, reset };
};
