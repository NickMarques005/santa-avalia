import { useCallback, useRef, useState } from "react";
import { useCompleteVideoUpload, useInitVideoUpload } from "@/resources/api/services/storage/videos/videoUpload.api";
import { DirectUploadCancelledError, useDirectUpload } from "./useDirectUpload";
import { validateVideoFile } from "@/shared/utils/media/validateVideoFile";
import type { VideoUploadResult } from "@/shared/types/media/video.types";

export type VideoUploadPhase = "idle" | "validating" | "uploading" | "processing" | "error";

/**
 * Fluxo completo de envio de vídeo: valida no navegador → pede a URL pré-assinada → PUT direto ao R2 (com progresso e
 * cancelamento) → o servidor confere o arquivo (`complete`). Devolve o `VideoUploadResult` conferido; qualquer falha
 * vira `error` (mensagem pronta para exibir) e o temporário reprovado já foi apagado pelo servidor.
 */
export const useVideoUpload = () => {
  const { mutateAsync: initUpload } = useInitVideoUpload();
  const { mutateAsync: completeUpload } = useCompleteVideoUpload();
  const { start: startDirect, cancel: cancelDirect, reset: resetDirect, progress } = useDirectUpload();
  const [phase, setPhase] = useState<VideoUploadPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const upload = useCallback(
    async (file: File): Promise<VideoUploadResult | null> => {
      cancelledRef.current = false;
      setError(null);
      setFileName(file.name);
      setPhase("validating");

      const fail = (message: string) => {
        setError(message);
        setPhase("error");
        return null;
      };

      try {
        const validation = await validateVideoFile(file);
        if (!validation.ok) return fail(validation.message);

        const init = await initUpload({ mimeType: file.type, size: file.size });
        const target = init.data;
        if (!target) return fail("Não foi possível iniciar o envio.");

        setPhase("uploading");
        await startDirect({ url: target.uploadUrl, file, headers: target.headers });

        setPhase("processing");
        const completed = await completeUpload({ videoId: target.videoId });
        if (!completed.data) return fail("Não foi possível validar o vídeo enviado.");

        setPhase("idle");
        return completed.data;
      } catch (err) {
        if (err instanceof DirectUploadCancelledError || cancelledRef.current) {
          setError(null);
          setPhase("idle");
          return null;
        }
        return fail(err instanceof Error ? err.message : "Não foi possível enviar o vídeo.");
      }
    },
    [initUpload, completeUpload, startDirect],
  );

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    cancelDirect();
  }, [cancelDirect]);

  const reset = useCallback(() => {
    setPhase("idle");
    setError(null);
    setFileName(null);
    resetDirect();
  }, [resetDirect]);

  return { upload, cancel, reset, phase, progress, error, fileName, isBusy: phase !== "idle" && phase !== "error" };
};
