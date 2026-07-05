import React from "react";
import styles from "./BasicInfoSection.module.scss";
import { BasicInfoSectionProps } from "./types";
import images from "@/shared/utils/ui/images/images";

const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({ eventView }) => {
  const eventImageUrl = eventView.imageUrl ?? null;
  const decorUrl =
    images.main_images.illustration.main_page_highlights_illustration;

  return (
    <div className={styles.twoColumn}>
      <div className={styles.imageColumn}>
        <div className={styles.imageBox} aria-hidden={false}>
          <div className={styles.waveShapeAura} aria-hidden="true" />
          <div className={styles.waveShape} aria-hidden="true" />
          <div className={styles.waveShapeEdge} aria-hidden="true" />
          <div className={styles.waveShapeGlow} aria-hidden="true" />

          {eventImageUrl && (
            <div
              className={styles.eventBg}
              style={{ backgroundImage: `url(${eventImageUrl})` }}
              aria-hidden="true"
            />
          )}

          <div className={styles.gradientOverlay} aria-hidden="true" />

          {!eventImageUrl && (
            <img
              src={decorUrl}
              alt=""
              aria-hidden="true"
              className={styles.decoration}
              loading="lazy"
            />
          )}
        </div>
      </div>

      <div className={styles.infoColumn}>
        <div className={styles.infoGroup}>
          <label className={styles.infoLabel}>Nome do Evento</label>
          <div className={styles.infoValue}>{eventView.name}</div>
        </div>

        {eventView.description && (
          <div className={styles.infoGroup}>
            <label className={styles.infoLabel}>Descrição Completa</label>
            <div className={styles.infoValueLong}>{eventView.description}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BasicInfoSection;
