/**
 * Vídeo hospedado no R2 (privado). Nunca há URL guardada: a reprodução usa uma URL assinada e curta pedida na hora
 * (`VideoPlayback`). `videoId` é a key do objeto (`santaavalia/temp/videos/…` até o form ser salvo, depois
 * `santaavalia/forms/videos/…`).
 */
export type VideoAlignment = "start" | "center" | "end";

export interface VideoData {
  videoId: string;
  mimeType: string;
  size: number;
  durationSec: number;
  /** HEVC (.mov de iPhone) pode não tocar em todos os navegadores. */
  codecWarning?: boolean;
  /** O áudio está num formato que muitos navegadores não tocam (ex.: AC-3): o vídeo pode ficar mudo. */
  audioWarning?: boolean;
  alignment?: VideoAlignment;
  width?: number;
  caption?: string;
}

/** Resposta de `POST /storage/video/init`. */
export interface VideoUploadInit {
  videoId: string;
  uploadUrl: string;
  expiresIn: number;
  headers: Record<string, string>;
}

/** Resposta de `POST /storage/video/complete`: o que o servidor conferiu no arquivo enviado. */
export interface VideoUploadResult {
  videoId: string;
  mimeType: string;
  size: number;
  durationSec: number;
  codecWarning: boolean;
  audioWarning: boolean;
}

export interface VideoPlayback {
  url: string;
  mimeType: string;
  /** Segundos de validade da URL. */
  expiresIn: number;
}

export const VIDEO_ACCEPTED_TYPES = ["video/mp4", "video/quicktime"] as const;
export const VIDEO_MAX_MB = 150;
export const VIDEO_MAX_DURATION_SEC = 180;
export const MAX_VIDEOS_PER_FORM = 5;
