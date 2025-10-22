import React from 'react';
import BaseIcon from '@/shared/components/icon/BaseIcon';
import images from '@/shared/utils/ui/images/images';
import styles from './CurrentEventSection.module.scss';
import { CurrentEventSectionProps } from './types';

const CurrentEventSection: React.FC<CurrentEventSectionProps> = ({
  eventName,
  eventPeriod,
  eventStatus,
  eventImage,
}) => {
  return (
    <div className={styles.currentEventContainer}>
      <div className={styles.currentEventContent}>
        <h2 className={styles.eventName}>{eventName}</h2>
        <div className={styles.eventInfoRow}>
          <BaseIcon name="FaCalendar" size={18} color="#eeeeee" />
          <span>{eventPeriod}</span>
        </div>
        <div className={styles.eventInfoRow}>
          <BaseIcon name="FaClock" size={18} color="#eeeeee" />
          <span>Status: {eventStatus}</span>
        </div>
        <div className={styles.eventButtonGroup}>
          <button className={styles.outlineButton}>Ver Detalhes do Evento</button>
          <button className={styles.primaryButton}>Ir para Avaliações</button>
        </div>
      </div>

      <div className={styles.currentEventImageContainer}>
        {eventImage ? (
          <img className={styles.eventImage} src={eventImage} alt="Imagem do Evento" />
        ) : (
          <img
            className={styles.eventIconImage}
            src={images.event_images.logo.santaavalia_event_icon_transparency}
            alt="logo-event-icon"
          />
        )}
      </div>
    </div>
  );
};

export default CurrentEventSection;
