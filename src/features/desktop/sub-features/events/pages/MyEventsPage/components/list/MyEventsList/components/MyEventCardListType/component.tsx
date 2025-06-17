import { MyEventCardListTypeProps } from "./types";
import styles from "./MyEventCardListType.module.scss";
import BaseDivider from "@/shared/components/divider/BaseDivider";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const MyEventCardListType = ({ event }: MyEventCardListTypeProps) => {
  const hasValidImage = !!event.image && event.image.trim() !== "";

  return (
    <div
      className={`${styles.cardHorizontal} ${!event.isPublished ? styles.draft : ""}`}
    >
      <div className={styles.cardImageSection}>
        <div className={styles.imageOverlay}>
          {hasValidImage ? (
            <img className={styles.eventImage} src={event.image} alt={event.name} />
          ) : (
            <div className={styles.placeholderIconContainer}>
              <BaseIcon
                name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
                size={24}
                color={event.isPublished ? "#fff" : "#feecec"}
              />
            </div>
          )}
        </div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.headerRow}>
          <h3 className={styles.nameTitle}>{event.name}</h3>
          <BaseIcon name="FaEllipsisVertical" hasHover size={18} color="#555" />
        </div>

        <p className={styles.description}>
          {event.description || "Adicione uma descrição"}
        </p>

        <BaseDivider />

        <div className={styles.infoRows}>
          <div className={styles.infoRow}>
            <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
            <span className={styles.infoText}>
              {event.startDate
                ? new Date(event.startDate).toLocaleDateString()
                : "Escolha uma data"}
            </span>
          </div>

          <div className={styles.infoRow}>
            <BaseIcon name="FaLocationDot" size={16} color="#939393" />
            <span className={styles.infoText}>
              {event.location || "Escolha um local"}
            </span>
          </div>
        </div>

        <BaseDivider />

        <div className={styles.membersContainer}>
          <BaseIcon name="FaUsers" size={16} color="#939393" />
          <span className={styles.membersText}>
            {event.members.length} membro{event.members.length !== 1 ? "s" : ""} participando
          </span>
        </div>

        <button className={styles.button}>
          {event.isPublished ? (
            "Ver Detalhes"
          ) : (
            <>
              <BaseIcon name="FaPencil" size={16} color="#f7f7f7" />
              Editar
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MyEventCardListType;
