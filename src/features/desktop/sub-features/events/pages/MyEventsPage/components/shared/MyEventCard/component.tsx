import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./MyEventCard.module.scss";
import BaseDivider from "@/shared/components/divider/BaseDivider";
import { MyEventCardProps } from "./types";

const MyEventCard = ({ event }: MyEventCardProps) => {
  const hasValidImage = !!event.image && event.image.trim() !== "";
  const isSketch = !event.isPublished;

  return (
    <div className={`${styles.card} ${isSketch ? styles.sketch : ""}`}>
      <div className={`${styles.cardHeader} ${isSketch ? styles.sketch : ""}`}>
        <div className={styles.cardHeaderOverlay}>
          <div className={styles.headerLeft}>
            <div className={styles.eventImageContainer}>
              {hasValidImage ? (
                <img className={styles.eventImage} src={event.image} alt={event.name} />
              ) : (
                <div className={styles.placeholderIconContainer}>
                  <BaseIcon
                    name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
                    size={20}
                    color={event.isPublished ? "#fff" : "#feecec"}
                  />
                </div>
              )}
            </div>
            <h3 className={styles.cardNameTitle}>{event.name}</h3>
          </div>
          <BaseIcon name="FaEllipsisVertical" hasHover size={20} color="white" />
        </div>
      </div>

      <div className={styles.cardInfo}>
        <p className={styles.description}>{event.description || "Adicione uma descrição"}</p>

        <BaseDivider />

        <div className={styles.infoRowsContainer}>
          <div className={styles.infoRow}>
            <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
            <span className={styles.infoText}>
              {event.startDate ? new Date(event.startDate).toLocaleDateString() : "Escolha uma data"}
            </span>
          </div>

          <div className={styles.infoRow}>
            <BaseIcon name="FaLocationDot" size={16} color="#939393" />
            <span className={styles.infoText}>{event.location || "Escolha um local"}</span>
          </div>
        </div>

        <BaseDivider />

        <div className={styles.membersContainer}>
          <BaseIcon name="FaUsers" size={16} color="#939393" />
          <span className={styles.membersText}>
            {event.members.length} membro{event.members.length !== 1 ? "s" : ""} participando
          </span>
        </div>

        <button className={styles.actionButton}>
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

export default MyEventCard;
