import React, { useCallback, useRef, useState } from "react";
import clsx from "clsx";
import { LuPlay, LuTriangleAlert } from "react-icons/lu";
import styles from "./VideoPlayer.module.scss";
import VideoDurationBadge from "../VideoDurationBadge";
import { useSignedMediaUrl } from "@/shared/hooks/media/useSignedMediaUrl";
import { useRememberedVolume } from "@/shared/hooks/media/useRememberedVolume";
import type { VideoPlayback } from "@/shared/types/media/video.types";

export interface VideoPlayerProps {
  /** Busca a URL assinada de reprodução (chamada ao clicar em play e quando a URL expira). */
  fetchPlayback: () => Promise<VideoPlayback>;
  title?: string;
  durationSec?: number;
  /** HEVC: se o navegador não tocar, a mensagem de erro sugere exportar em MP4 (H.264). */
  codecWarning?: boolean;
  className?: string;
}

/**
 * Player de vídeo privado, carregado sob demanda: mostra um cartão com título e duração e só pede a URL assinada
 * quando a pessoa clica em play (nada é baixado antes). O `<video>` faz requisições Range (seek); se a URL expirar no
 * meio, renova uma vez e retoma do mesmo ponto. Genérico — não conhece formulário, avaliação nem builder.
 */
const VideoPlayer: React.FC<VideoPlayerProps> = ({ fetchPlayback, title, durationSec, codecWarning, className }) => {
  const [started, setStarted] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const resumeAtRef = useRef<number | null>(null);
  const { apply: applyRememberedVolume, remember: rememberVolume } = useRememberedVolume();
  // Ao montar o <video>, já nasce com o volume/mudo escolhidos no último vídeo.
  const setVideoElement = useCallback(
    (element: HTMLVideoElement | null) => {
      videoRef.current = element;
      if (element) applyRememberedVolume(element);
    },
    [applyRememberedVolume],
  );
  const retriedRef = useRef(false);

  const media = useSignedMediaUrl(async () => {
    const playback = await fetchPlayback();
    return { url: playback.url, expiresIn: playback.expiresIn };
  });
  const { refresh } = media;

  const handlePlay = useCallback(async () => {
    setStarted(true);
    setPlaybackFailed(false);
    retriedRef.current = false;
    try {
      await refresh();
    } catch {
      // `media.error` mostra a mensagem
    }
  }, [refresh]);

  // Erro do <video> com URL já carregada: quase sempre expiração. Renova uma vez e retoma de onde parou.
  const handleVideoError = useCallback(async () => {
    if (retriedRef.current) {
      setPlaybackFailed(true);
      return;
    }
    retriedRef.current = true;
    resumeAtRef.current = videoRef.current?.currentTime ?? null;
    try {
      await refresh();
    } catch {
      setPlaybackFailed(true);
    }
  }, [refresh]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video || resumeAtRef.current === null) return;
    video.currentTime = resumeAtRef.current;
    resumeAtRef.current = null;
    void video.play().catch(() => undefined);
  }, []);

  const failureMessage = playbackFailed
    ? codecWarning
      ? "Este navegador não conseguiu tocar o vídeo (provavelmente HEVC). Peça ao autor para exportá-lo em MP4 (H.264)."
      : "Não foi possível reproduzir o vídeo."
    : media.error;

  if (!started) {
    return (
      <button type="button" className={clsx(styles.poster, className)} onClick={() => void handlePlay()} aria-label={title ? `Reproduzir vídeo: ${title}` : "Reproduzir vídeo"}>
        <span className={styles.playIcon}>
          <LuPlay size={28} />
        </span>
        {title && <span className={styles.posterTitle}>{title}</span>}
        {typeof durationSec === "number" && <VideoDurationBadge durationSec={durationSec} className={styles.duration} />}
      </button>
    );
  }

  if (failureMessage) {
    return (
      <div className={clsx(styles.poster, styles.failed, className)} role="alert">
        <LuTriangleAlert size={24} />
        <span className={styles.posterTitle}>{failureMessage}</span>
        <button type="button" className={styles.retry} onClick={() => void handlePlay()}>
          Tentar de novo
        </button>
      </div>
    );
  }

  if (!media.url) {
    return <div className={clsx(styles.poster, className)} aria-busy="true"><span className={styles.posterTitle}>Carregando vídeo…</span></div>;
  }

  return (
    <video
      ref={setVideoElement}
      className={clsx(styles.video, className)}
      src={media.url}
      controls
      autoPlay
      playsInline
      preload="metadata"
      controlsList="nodownload"
      onError={() => void handleVideoError()}
      onLoadedMetadata={handleLoadedMetadata}
      onVolumeChange={(event) => rememberVolume(event.currentTarget)}
    />
  );
};

export default VideoPlayer;
