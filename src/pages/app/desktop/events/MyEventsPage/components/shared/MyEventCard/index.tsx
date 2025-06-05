import styles from "./styles.module.css";
import { AcademicEventStructure } from "@/types/features/event/event";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import DefaultDivider from "@/shared-components/divider/BaseDivider";

interface Props {
    event: AcademicEventStructure;
}

const MyEventCard = ({ event }: Props) => {
    const hasValidImage = !!event.image && event.image.trim() !== "";

    return (
        <div className={`${styles.card} ${!event.isPublished && styles.sketch}`}>
            <div className={`${styles.cardHeader} ${!event.isPublished && styles.sketch}`}>
                <div className={styles.cardHeaderOverlay}>
                    <div className={styles.headerLeft}>
                        <div className={styles.eventImageContainer}>
                            {hasValidImage ? (
                                <img
                                    src={event.image}
                                    alt={event.name}
                                    className={styles.eventImage}
                                />
                            ) : (
                                <div className={styles.placeholderIconContainer}>
                                    {
                                        event.isPublished ?
                                            <BaseIcon name={"FaCalendar"} size={20} color="#fff" />
                                            :
                                            <BaseIcon name={"FaPenToSquare"} size={20} color="#feecec" />
                                    }
                                </div>
                            )}
                        </div>
                        <h3 className={styles.cardNameTitle}>{event.name}</h3>
                    </div>
                    <BaseIcon name="FaEllipsisVertical" hasHover={true} size={20} color="white" />
                </div>
            </div>
            <div className={styles.cardInfo}>

                <p className={styles.description}>{event.description || "Adicione uma descrição"}</p>
                <DefaultDivider />
                <div className={styles.infoRowsContainer}>

                    <div className={styles.infoRow}>
                        <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
                        <span className={styles.infoText}>
                            {
                                event.startDate ?
                                    new Date(event.startDate).toLocaleDateString()
                                    :
                                    "Escolha uma data"
                            }
                        </span>
                    </div>

                    <div className={styles.infoRow}>
                        <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                        <span className={styles.infoText}>{event.location || "Escolha um local"}</span>
                    </div>

                </div>
                <DefaultDivider />
                <div className={styles.membersContainer}>
                    <BaseIcon name={"FaUsers"} size={16} color="#939393" />
                    <span className={styles.membersText}>
                        {event.members.length} membro{event.members.length !== 1 ? "s" : ""} participando
                    </span>
                </div>
                <button className={styles.button}>
                    {
                        event.isPublished ?
                            "Ver Detalhes"
                            :
                            (
                                <>
                                    <BaseIcon name={"FaPencil"} size={16} color="#f7f7f7" />
                                    {"Editar"}
                                </>
                            )
                    }
                </button>
            </div>
        </div>
    );
};


export default MyEventCard;