import { VIDEO_ACCEPTED_TYPES, VIDEO_MAX_DURATION_SEC, VIDEO_MAX_MB } from "@/shared/types/media/video.types";
import { readVideoMetadata, VideoFileMetadata } from "./readVideoMetadata";
import { formatDuration } from "./formatDuration";

export type VideoFileValidation = { ok: true; metadata: VideoFileMetadata } | { ok: false; message: string };

/**
 * Pré-checagem de UX antes de enviar (tipo, tamanho e duração lida pelo navegador). O servidor repete tudo — e
 * confere a duração no próprio arquivo —, então isto só evita subir 150 MB para ser recusado.
 */
export const validateVideoFile = async (
  file: File,
  limits: { maxMB?: number; maxDurationSec?: number } = {},
): Promise<VideoFileValidation> => {
  const maxMB = limits.maxMB ?? VIDEO_MAX_MB;
  const maxDurationSec = limits.maxDurationSec ?? VIDEO_MAX_DURATION_SEC;

  if (!(VIDEO_ACCEPTED_TYPES as readonly string[]).includes(file.type)) {
    return { ok: false, message: "Envie um vídeo MP4 ou MOV." };
  }
  if (file.size === 0) return { ok: false, message: "O arquivo está vazio." };
  if (file.size > maxMB * 1024 * 1024) return { ok: false, message: `O vídeo deve ter no máximo ${maxMB} MB.` };

  try {
    const metadata = await readVideoMetadata(file);
    // 1 s de folga, a mesma do servidor (arredondamento do container).
    if (metadata.durationSec > maxDurationSec + 1) {
      return { ok: false, message: `O vídeo deve ter no máximo ${formatDuration(maxDurationSec)} (o seu tem ${formatDuration(metadata.durationSec)}).` };
    }
    return { ok: true, metadata };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Não foi possível ler o vídeo." };
  }
};
