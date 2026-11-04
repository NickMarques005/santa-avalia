import { ReactNode } from "react";
import type { VideoPlayback } from "@/shared/types/media/video.types";

export interface ResponseVideoPlaybackContextValue {
  /** URL assinada de reprodução do vídeo (`videoId` = key do vídeo no bloco do formulário). */
  fetchPlayback: (videoId: string) => Promise<VideoPlayback>;
}

export interface ResponseVideoPlaybackProviderProps extends ResponseVideoPlaybackContextValue {
  children: ReactNode;
}

export interface EvaluationVideoPlaybackProviderProps {
  evaluationId: string;
  children: ReactNode;
}
