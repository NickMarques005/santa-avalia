import { AcademicEventStructure } from "@/types/features/event/event";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import DefaultDivider from "@/shared-components/divider/BaseDivider";
import styles from "./styles.module.css";

interface MySketchEventCardProps {
    event: AcademicEventStructure;
    onEdit?: (event: AcademicEventStructure) => void;
}

const MySketchEventCard = ({ event, onEdit }: MySketchEventCardProps) => {
    const hasImage = !!event.image?.trim();

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <div className={styles.cardHeaderOverlay}>
                    <div className={styles.headerLeft}>
                        <div className={styles.eventImageContainer}>
                            {hasImage ? (
                                <img
                                    src={event.image!}
                                    alt={event.name}
                                    className={styles.eventImage}
                                />
                            ) : (
                                <div className={styles.placeholderIconContainer}>
                                    <BaseIcon name="FaPenToSquare" size={20} color="#fff" />
                                </div>
                            )}
                        </div>
                        <h3 className={styles.cardNameTitle}>{event.name}</h3>
                    </div>
                    <button
                        className={styles.moreButton}
                        onClick={() => onEdit?.(event)}
                        aria-label="Editar rascunho"
                    >
                        <BaseIcon name="FaEllipsisVertical" size={18} color="#fff" />
                    </button>
                </div>
            </div>

            <div className={styles.cardInfo}>
                <p className={styles.description}>
                    {event.description || "Sem descrição..."}
                </p>
                <DefaultDivider />

                <div className={styles.infoRowsContainer}>
                    <div className={styles.infoRow}>
                        <BaseIcon name="FaCalendarDays" size={16} color="#666" />
                        <span className={styles.infoText}>
                            {event.startDate
                                ? new Date(event.startDate).toLocaleDateString()
                                : "Data não definida"}
                        </span>
                    </div>

                    <div className={styles.infoRow}>
                        <BaseIcon name="FaLocationDot" size={16} color="#666" />
                        <span className={styles.infoText}>
                            {event.location || "Local não definido"}
                        </span>
                    </div>
                </div>

                <DefaultDivider />

                <div className={styles.membersContainer}>
                    <BaseIcon name="FaUsers" size={16} color="#666" />
                    <span className={styles.membersText}>
                        {event.members.length}{" "}
                        {event.members.length === 1 ? "membro" : "membros"} no rascunho
                    </span>
                </div>

                <button
                    className={styles.editButton}
                    onClick={() => onEdit?.(event)}
                >
                    <BaseIcon name="FaPencil" size={16} color="#fff" />
                    <span>Editar Rascunho</span>
                </button>
            </div>
        </div>
    );
};

export default MySketchEventCard;
