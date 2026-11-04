import React from "react";
import styles from "./EventDescriptionSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import { EventDescriptionSectionProps } from "./types";
import sectionStyles from "../../../../styles/section-header.module.scss";
import { LuCalendarDays, LuInfo } from "react-icons/lu";

const EventDescriptionSection: React.FC<EventDescriptionSectionProps> = ({
  name,
  description,
  imageUrl,
  fallbackIllustrationSrc,
}) => {
  const paragraphs = description
    ? description.split("\n").filter((p) => p.trim().length > 0)
    : [];
  const hasDescription = paragraphs.length > 0;

  return (
    <MidSection
      title="Sobre o Evento"
      className={sectionStyles.customSection}
      headerClassName={sectionStyles.customHeader}
    >
      <div className={styles.descriptionContainer}>
        <div className={styles.imageWrap} aria-hidden="true">
          {imageUrl ? (
            <>
              <img src={imageUrl} alt={name} className={styles.image} />
              <div className={styles.imageOverlay} />
            </>
          ) : (
            <div className={styles.imageFallback}>
              {fallbackIllustrationSrc ? (
                <img
                  src={fallbackIllustrationSrc}
                  alt=""
                  className={styles.fallbackIllustration}
                />
              ) : (
                <div className={styles.fallbackIcon}>
                  <LuCalendarDays size={36} color="currentColor" />
                </div>
              )}
            </div>
          )}
        </div>

        <div className={styles.textWrap}>
          {hasDescription ? (
            <div className={styles.descriptionBody}>
              {paragraphs.map((p, i) => (
                <p key={i} className={styles.paragraph}>
                  {p}
                </p>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <LuInfo size={20} color="currentColor" />
              <span>Nenhuma descrição disponível para este evento.</span>
            </div>
          )}
        </div>
      </div>
    </MidSection>
  );
};

export default EventDescriptionSection;
