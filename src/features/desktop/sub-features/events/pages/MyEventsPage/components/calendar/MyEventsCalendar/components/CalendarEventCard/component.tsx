import BaseIcon from "@/shared/components/icon/BaseIcon";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import AvatarGroup from "@/shared/components/avatar/AvatarGroup";
import BaseDivider from "@/shared/components/divider/BaseDivider";

import styles from "./CalendarEventCard.module.scss";
import { CalendarEventCardProps } from "./types";

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
  const { name, description, startDate, location, image, members } = event;

  const hasValidImage = !!image && image.trim() !== "";

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        {hasValidImage && <img className={styles.eventImage} src={image} alt={name} />}

        <div className={styles.cardHeaderOverlay}>
          <div className={styles.eventIconWrapper}>
            <div className={styles.placeholderIconContainer}>
              <BaseIcon name="FaCalendar" size={14} color="#fff" />
            </div>
          </div>

          <span className={styles.title}>{name}</span>
        </div>
      </div>

      <div className={styles.cardInfo}>
        <p className={styles.description}>{description || "Sem descrição"}</p>

        <div className={styles.infoRow}>
          <BaseIcon name="FaLocationDot" size={15} color="#888" />
          <span className={styles.infoText}>{location || "Escolha uma localização"}</span>
        </div>

        <div className={styles.infoRow}>
          <BaseIcon name="FaClock" size={15} color="#888" />
          <span className={styles.infoText}>
            {startDate ? formatHourFromISOString(startDate) : "Escolha uma data"}
          </span>
        </div>

        <BaseDivider />

        {members?.length > 0 && <AvatarGroup size={34} members={members} maxVisible={2} />}
      </div>
    </div>
  );
};

export default CalendarEventCard;
