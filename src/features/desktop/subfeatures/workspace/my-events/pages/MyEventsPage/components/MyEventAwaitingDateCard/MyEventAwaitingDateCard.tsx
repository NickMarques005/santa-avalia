import { FaCalendarDays, FaEllipsisVertical, FaLocationDot, FaPenToSquare, FaPencil, FaUsers } from "react-icons/fa6";
import styles from "./MyEventAwaitingDateCard.module.scss";
import { MyEventAwaitingDateCardProps } from "./types";

const MyEventAwaitingDateCard = ({ event, onEdit }: MyEventAwaitingDateCardProps) => {
  const hasImage = !!event.imageUrl?.trim();
  const isDraft = !event.isPublished;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderOverlay}>
          <div className={styles.headerLeft}>
            <div className={styles.eventImageContainer}>
              {hasImage ? (
                <img className={styles.eventImage} src={event.imageUrl!} alt={event.name} />
              ) : (
                <div className={styles.placeholderIconContainer}>
                  <FaPenToSquare size={20} color="#fff" />
                </div>
              )}
            </div>
            <h3 className={styles.cardNameTitle}>{event.name}</h3>
          </div>

          <button className={styles.moreButton} onClick={() => onEdit?.(event)} aria-label="Editar evento">
            <FaEllipsisVertical size={18} color="#fff" />
          </button>
        </div>
      </div>

      <div className={styles.cardInfo}>
        {isDraft && <span className={styles.draftBadge}>Rascunho</span>}

        <div className={styles.infoRowsContainer}>
          <div className={styles.infoRow}>
            <FaCalendarDays size={16} color="#666" />
            <span className={styles.infoText}>Data não definida</span>
          </div>

          <div className={styles.infoRow}>
            <FaLocationDot size={16} color="#666" />
            <span className={styles.infoText}>{event.locationName || "Local não definido"}</span>
          </div>
        </div>

        <div className={styles.membersContainer}>
          <FaUsers size={16} color="#666" />
          <span className={styles.membersText}>
            {event.memberCount ?? 0} {event.memberCount === 1 ? "membro" : "membros"}
          </span>
        </div>

        <button className={styles.editButton} onClick={() => onEdit?.(event)}>
          <FaPencil size={16} color="#fff" />
          <span>{isDraft ? "Editar Rascunho" : "Definir Data"}</span>
        </button>
      </div>
    </div>
  );
};

export default MyEventAwaitingDateCard;