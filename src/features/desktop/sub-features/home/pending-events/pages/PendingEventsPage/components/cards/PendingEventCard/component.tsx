import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatFullDateTime, formatHourFromISOString } from "@/shared/utils/date/formatDate";
import EventMembersPreview from "../../shared/EventMembersPreview";
import { PendingEventCardProps } from "./types";

import styles from "./PendingEventCard.module.scss";

const PendingEventCard = ({ event }: PendingEventCardProps) => {
  const hasValidImage = !!event.image && event.image.trim() !== "";

  return (
    <div className={styles.card}>
      <div className={styles.cardInfoWrapper}>
        <div className={styles.infoContainer}>
          {/* Data com destaque */}
          <div className={styles.dateContainer}>
            <p className={styles.dateText}>
              {event.startDate && formatFullDateTime(event.startDate)}
            </p>
          </div>

          {/* Conteúdo principal */}
          <div className={styles.contentContainer}>
            <h3 className={styles.eventTitle}>{event.name}</h3>
            <p className={styles.description}>{event.description}</p>

            {/* Local e horário */}
            <div className={styles.infoRowsContainer}>
              <div className={styles.infoRow}>
                <BaseIcon name="FaLocationDot" size={20} color="#939393" />
                <span className={styles.infoText}>{event.location}</span>
              </div>
              <div className={styles.infoRow}>
                <BaseIcon name="FaClock" size={20} color="#939393" />
                <span className={styles.infoText}>
                  {event.startDate && formatHourFromISOString(event.startDate)}
                </span>
              </div>
            </div>
          </div>

          <button className={styles.seeDetailsButton}>Ver Detalhes</button>
        </div>

        {/* Imagem */}
        <div className={styles.eventImageContainer}>
          {hasValidImage ? (
            <img
              src={event.image}
              alt={event.name}
              className={styles.eventImage}
            />
          ) : (
            <div className={styles.placeholderIconContainer}>
              <BaseIcon name="FaCalendar" size={34} color="#fff" />
            </div>
          )}
        </div>
      </div>

      {/* Membros */}
      <div className={styles.cardMembersContainer}>
        <EventMembersPreview members={event.members || []} />
      </div>
    </div>
  );
};

export default PendingEventCard;