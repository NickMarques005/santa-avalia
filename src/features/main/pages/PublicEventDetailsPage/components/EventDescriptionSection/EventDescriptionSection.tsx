import React from "react";
import styles from "./EventDescriptionSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import { EventDescriptionSectionProps } from "./types";
import sectionStyles from "../../../../styles/section-header.module.scss";
import { LuCalendarDays, LuInfo } from "react-icons/lu";
const EventDescriptionSection: React.FC<EventDescriptionSectionProps> = ({
  name,
  description,
  imageUrl
}) => {
  const paragraphs = description ? description.split("\n").filter(p => p.trim().length > 0) : [];
  const hasDescription = paragraphs.length > 0;
  return <MidSection title="Sobre o Evento" className={sectionStyles.customSection} headerClassName={sectionStyles.customHeader}>
      <div className={styles.descriptionContainer}>
        <div className={styles.imageWrap} aria-hidden="true">
          {imageUrl ? <>
              <img src={imageUrl} alt={name} className={styles.image} />
              <div className={styles.imageOverlay} />
            </> : <div className={styles.imageFallback}>
              <div className={styles.fallbackSpot1} />
              <div className={styles.fallbackSpot2} />
              <LuCalendarDays size={44} color="rgba(255,255,255,0.8)" />
            </div>}
        </div>

        <div className={styles.textWrap}>
          {hasDescription ? <div className={styles.descriptionBody}>
              {paragraphs.map((p, i) => <p key={i} className={styles.paragraph}>
                  {p}
                </p>)}
            </div> : <div className={styles.emptyState}>
              <LuInfo size={20} color="currentColor" />
              <span>Nenhuma descrição disponível para este evento.</span>
            </div>}
        </div>
      </div>
    </MidSection>;
};
export default EventDescriptionSection;