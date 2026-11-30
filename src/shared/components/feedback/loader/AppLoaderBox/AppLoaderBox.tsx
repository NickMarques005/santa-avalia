import React from "react";
import styles from "./AppLoaderBox.module.scss";
import type { AppLoaderBoxProps } from "./types";
import videos from "@/shared/utils/ui/videos/videos";
import images from "@/shared/utils/ui/images/images";

const AppLoaderBox: React.FC<AppLoaderBoxProps> = ({
  size = 160,
  variant = "default",
  videoReady = false,
}) => {
  const loadingAnimation = videos.loading.loading_animation;
  const isAdmin = variant === "admin";

  return (
    <div
      className={styles.loaderContainer}
      style={{ "--loader-size": `${size}px` } as React.CSSProperties}
    >
      <div
        className={`${styles.circleWrapper} ${isAdmin ? styles.adminWrapper : ""}`}
        style={{ width: size, height: size }}
      >
        <div className={`${styles.glowBorder} ${isAdmin ? styles.adminGlow : ""}`} />
        <div className={`${styles.circle} ${isAdmin ? styles.adminCircle : ""}`}>
          <div className={styles.innerContent}>

            <div className={`${styles.shieldSlot} ${!isAdmin ? styles.visible : styles.hidden}`}>
              <div className={styles.shieldWrapper}>
                <div className={styles.defaultBadge}>
                  <div className={`${styles.videoSlot} ${videoReady ? styles.videoVisible : styles.videoHidden}`}>
                    <video
                      className={styles.loadingAnimation}
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source src={loadingAnimation} type="video/webm" />
                    </video>
                  </div>
                </div>
                <div className={styles.defaultRing} />
                <div className={styles.defaultRing2} />
              </div>
            </div>

            <div className={`${styles.shieldSlot} ${isAdmin ? styles.visible : styles.hidden}`}>
              <div className={styles.shieldWrapper}>
                <div className={styles.shieldBadge}>
                  <img
                    src={images.admin_images.access_verification_illustration}
                    alt=""
                    className={styles.adminIllustration}
                    draggable={false}
                  />
                </div>
                <div className={styles.shieldRing} />
                <div className={styles.shieldRing2} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AppLoaderBox;