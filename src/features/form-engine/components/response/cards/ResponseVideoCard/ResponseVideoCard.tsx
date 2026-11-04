import React from "react";
import clsx from "clsx";
import styles from "./ResponseVideoCard.module.scss";
import { ResponseVideoCardProps } from "./types";
import VideoPlayer from "@/shared/components/media/video/VideoPlayer";
import VideoDurationBadge from "@/shared/components/media/video/VideoDurationBadge";
import { useResponseVideoPlayback } from "@/app/contexts/local/response-form/ResponseVideoPlaybackContext";

const ResponseVideoCard: React.FC<ResponseVideoCardProps> = ({ content, className }) => {
  const playback = useResponseVideoPlayback();
  const video = content.video;

  return (
    <div className={clsx(styles.videoCard, className)}>
      <div className={clsx(styles.borderAccent, "theme-border-accent")} />

      <div className={styles.content}>
        {content.title && <h3 className={styles.title}>{content.title}</h3>}

        {content.description && <p className={styles.description}>{content.description}</p>}

        {video ? (
          <div className={styles.videoWrapper}>
            {playback ? (
              <VideoPlayer
                title={content.title || undefined}
                durationSec={video.durationSec}
                codecWarning={video.codecWarning}
                fetchPlayback={() => playback.fetchPlayback(video.videoId)}
              />
            ) : (
              // Sem fonte de reprodução (ex.: miniatura do form): só o cartão, sem rede.
              <div className={styles.staticPoster}>
                <span>{content.title || "Vídeo"}</span>
                <VideoDurationBadge durationSec={video.durationSec} />
              </div>
            )}
            {video.caption && <p className={styles.caption}>{video.caption}</p>}
          </div>
        ) : (
          <div className={styles.noVideo}>
            <p className={styles.noVideoText}>Sem vídeo</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponseVideoCard;
