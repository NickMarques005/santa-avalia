import React from "react";
import styles from "./EditBasicInfoSection.module.scss";
import images from "@/shared/utils/ui/images/images";
import { EditBasicInfoSectionProps } from "./types";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { MdImage } from "react-icons/md";
import { LuInfo } from "react-icons/lu";

const EditBasicInfoSection: React.FC<EditBasicInfoSectionProps> = ({
  currentEvent,
}) => {
  const eventImageUrl = currentEvent.image?.url ?? null;
  const decorUrl = images.event_images.logo.santaavalia_event_vector_icon;

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Informações Básicas"
        groupIcon={LuInfo}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.container}>
          <div className={styles.imageSection}>
            <div className={styles.imageFrame}>
              {eventImageUrl ? (
                <div
                  className={styles.eventImage}
                  style={{
                    backgroundImage: `url(${eventImageUrl})`,
                  }}
                  aria-hidden="true"
                />
              ) : (
                <div className={styles.imagePlaceholder}>
                  <div className={styles.placeholderIcon}>
                    <MdImage size={40} color="#a8b1c2ff" />
                  </div>
                  <span className={styles.placeholderText}>
                    Adicione uma imagem ao evento
                  </span>
                </div>
              )}

              {eventImageUrl && (
                <div
                  className={styles.overlayBadgeContainer}
                  aria-hidden="true"
                >
                  <img
                    src={decorUrl}
                    alt=""
                    className={styles.overlayBadgeImage}
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <div className={styles.infoHeader}>
                <span className={styles.infoTitle}>Nome do Evento</span>
              </div>
              <div className={styles.infoContent}>
                <p className={styles.eventName}>{currentEvent.name}</p>
              </div>
            </div>

            {currentEvent.description && (
              <div className={styles.infoCard}>
                <div className={styles.infoHeader}>
                  <span className={styles.infoTitle}>Descrição</span>
                </div>
                <div className={styles.infoContent}>
                  <p className={styles.eventDescription}>
                    {currentEvent.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </ContentSection>
    </div>
  );
};

export default EditBasicInfoSection;
