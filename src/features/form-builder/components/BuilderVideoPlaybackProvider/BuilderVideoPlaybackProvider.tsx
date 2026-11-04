import React, { useCallback } from "react";
import { ResponseVideoPlaybackProvider } from "@/app/contexts/local/response-form/ResponseVideoPlaybackContext";
import { fetchVideoPlayback } from "@/resources/api/services/storage/videos/videoUpload.api";
import { useBuilderVideoPlaybackSource } from "@/features/form-builder/hooks/video/useBuilderVideoPlaybackSource";

/** Prévias dentro do builder: tocam os vídeos do form em edição pelas rotas do próprio formulário. */
const BuilderVideoPlaybackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getSource = useBuilderVideoPlaybackSource();

  const fetchPlayback = useCallback(
    (videoId: string) => {
      const source = getSource(videoId);
      if (!source) return Promise.reject(new Error("Salve o formulário para reproduzir este vídeo."));
      return fetchVideoPlayback(source, videoId);
    },
    [getSource],
  );

  return <ResponseVideoPlaybackProvider fetchPlayback={fetchPlayback}>{children}</ResponseVideoPlaybackProvider>;
};

export default BuilderVideoPlaybackProvider;
