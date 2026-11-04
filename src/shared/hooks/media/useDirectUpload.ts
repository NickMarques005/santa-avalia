import { useCallback, useEffect, useRef, useState } from "react";

export type DirectUploadStatus = "idle" | "uploading" | "done" | "error" | "cancelled";

export class DirectUploadCancelledError extends Error {
  constructor() {
    super("Envio cancelado.");
    this.name = "DirectUploadCancelledError";
  }
}

export interface DirectUploadStartOptions {
  /** URL pré-assinada (PUT). */
  url: string;
  file: Blob;
  /** Precisam ser exatamente os headers que a URL assinou (ex.: Content-Type). `Content-Length` o navegador define. */
  headers?: Record<string, string>;
}

/**
 * Envio de um arquivo grande direto ao storage por PUT (XHR, para ter progresso e cancelamento — `fetch` não expõe
 * progresso de upload). Genérico: não sabe de vídeo, formulário nem API do app; quem chama decide como obteve a URL.
 */
export const useDirectUpload = () => {
  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const [status, setStatus] = useState<DirectUploadStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(
    ({ url, file, headers }: DirectUploadStartOptions) =>
      new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhrRef.current = xhr;
        setStatus("uploading");
        setProgress(0);
        setError(null);

        xhr.open("PUT", url);
        Object.entries(headers ?? {}).forEach(([name, value]) => xhr.setRequestHeader(name, value));

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) setProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
        };
        xhr.onload = () => {
          xhrRef.current = null;
          if (xhr.status >= 200 && xhr.status < 300) {
            setProgress(100);
            setStatus("done");
            resolve();
            return;
          }
          const message = "Não foi possível enviar o arquivo. Tente novamente.";
          setStatus("error");
          setError(message);
          reject(new Error(message));
        };
        xhr.onerror = () => {
          xhrRef.current = null;
          const message = "Falha de conexão durante o envio. Tente novamente.";
          setStatus("error");
          setError(message);
          reject(new Error(message));
        };
        xhr.onabort = () => {
          xhrRef.current = null;
          setStatus("cancelled");
          reject(new DirectUploadCancelledError());
        };

        xhr.send(file);
      }),
    [],
  );

  const cancel = useCallback(() => xhrRef.current?.abort(), []);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    setError(null);
  }, []);

  // Fechar a tela no meio do envio não deixa o PUT rodando em segundo plano.
  useEffect(() => () => xhrRef.current?.abort(), []);

  return { start, cancel, reset, status, progress, error, isUploading: status === "uploading" };
};
