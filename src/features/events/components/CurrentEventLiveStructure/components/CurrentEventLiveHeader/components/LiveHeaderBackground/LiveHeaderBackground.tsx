import React from "react";
import styles from "./LiveHeaderBackground.module.scss";

interface LiveHeaderBackgroundProps {
  // Sem vídeo, o fundo cai só no gradiente animado de CSS.
  videoSrc?: string;
}

const LiveHeaderBackground: React.FC<LiveHeaderBackgroundProps> = ({ videoSrc }) => (
  <div className={styles.background} aria-hidden="true">
    {videoSrc && (
      <div className={styles.videoStage}>
        <video className={styles.bgVideo} autoPlay muted loop playsInline>
          <source src={videoSrc} type="video/webm" />
        </video>
      </div>
    )}
    <div className={styles.oceanGradient} />
    <img className={styles.mascot} src={""} alt="" />
  </div>
);

export default LiveHeaderBackground;
