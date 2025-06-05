import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";
import { formatFullDateTime, formatHourFromISOString } from "@/utils/date/formatDate";
import { AcademicEventStructure } from "@/types/features/event/event";
import { EventMembersPreview } from "../EventMembersPreview";

interface PendingEventCardProps {
    event: AcademicEventStructure;
}

const PendingEventCard = ({ event }: PendingEventCardProps) => {

    const hasValidImage = !!event.image && event.image.trim() !== "";

    return (
        <div className={styles.card}>
            <div className={styles.cardInfoWrapper}>
                <div className={styles.infoContainer}>
                    <div className={styles.dateContainer}>
                        <p className={styles.date}>{event.date && formatFullDateTime(event.date)}</p>
                    </div>
                    <div className={styles.contentContainer}>
                        <h3>{event.name}</h3>
                        <p className={styles.description}>{event.description}</p>
                        <div className={styles.infoRowsContainer}>
                            <div className={styles.infoRow}>
                                <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                                <span className={styles.infoText}>{event.location}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <BaseIcon name="FaClock" size={16} color="#939393" />
                                <span className={styles.infoText}>{event.date && formatHourFromISOString(event.date)}</span>
                            </div>
                        </div>
                    </div>

                    <button className={styles.seeDetailsButton}>Ver Detalhes</button>
                </div>
                <div className={styles.eventImageContainer}>
                    {hasValidImage ? (
                        <img src={event.image} alt={event.name} className={styles.eventImage} />
                    ) : (
                        <div className={styles.placeholderIconContainer}>
                            <BaseIcon name="FaCalendar" size={30} color="#fff" />
                        </div>
                    )}
                </div>
            </div>
            <div className={styles.cardMembersContainer}>
                <EventMembersPreview members={event.members || []} />
            </div>
        </div>
    );
};

export default PendingEventCard;