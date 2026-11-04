import React, { useMemo } from "react";
import { ResponseVideoPlaybackContext } from "./ResponseVideoPlaybackContext";
import { EvaluationVideoPlaybackProviderProps, ResponseVideoPlaybackProviderProps } from "./types";
import { fetchVideoPlayback } from "@/resources/api/services/storage/videos/videoUpload.api";

/**
 * Como o `FormResponseRenderer` obtém a URL assinada dos blocos de vídeo. Quem renderiza o formulário decide a fonte
 * (avaliação, builder/prévia).
 */
export const ResponseVideoPlaybackProvider: React.FC<ResponseVideoPlaybackProviderProps> = ({ fetchPlayback, children }) => {
  const value = useMemo(() => ({ fetchPlayback }), [fetchPlayback]);
  return <ResponseVideoPlaybackContext.Provider value={value}>{children}</ResponseVideoPlaybackContext.Provider>;
};

/** Reprodução pelas rotas da avaliação (dono da avaliação ou gestão do evento). */
export const EvaluationVideoPlaybackProvider: React.FC<EvaluationVideoPlaybackProviderProps> = ({ evaluationId, children }) => {
  const fetchPlayback = useMemo(
    () => (videoId: string) => fetchVideoPlayback({ kind: "evaluation", evaluationId }, videoId),
    [evaluationId],
  );
  return <ResponseVideoPlaybackProvider fetchPlayback={fetchPlayback}>{children}</ResponseVideoPlaybackProvider>;
};
