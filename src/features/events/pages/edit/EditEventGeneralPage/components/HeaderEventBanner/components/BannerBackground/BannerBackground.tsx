import React from "react";
import styles from "./BannerBackground.module.scss";
import { BannerBackgroundProps } from "./types";
import images from "@/shared/utils/ui/images/images";

const {
  edit_event_general_banner_background_illustration: BACKGROUND_ART,
  edit_event_general_banner_mascot_illustration: MASCOT_ART,
} = images.event_images.illustrations;

const BannerBackground: React.FC<BannerBackgroundProps> = ({
  imageUrl,
  eventName,
}) => {
  const hasImage = Boolean(imageUrl);

  return (
    <div className={styles.background} aria-hidden={!hasImage}>
      {hasImage ? (
        <div className={styles.media}>
          <img src={imageUrl!} alt={eventName} className={styles.mediaImage} />
        </div>
      ) : (
        <>
          <img src={BACKGROUND_ART} alt="" className={styles.art} />
          <img src={MASCOT_ART} alt="" className={styles.mascot} />
        </>
      )}
      <div className={styles.shade} />
    </div>
  );
};

export default BannerBackground;
