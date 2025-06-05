import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";
import DefaultDivider from "@/shared-components/divider/BaseDivider/index";
import { formatHourFromISOString } from "@/utils/date/formatDate";
import { AvatarGroup } from "@/shared-components/avatar/AvatarGroup/index";
import { AcademicEventStructure } from "@/types/features/event/event";

interface CalendarEventCardProps {
    event: AcademicEventStructure;
}

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
    const { name, description, startDate, location, image, members } = event;

    const hasValidImage = !!image && image.trim() !== "";

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                {hasValidImage && (
                    <img src={image} alt={name} className={styles.eventImage} />
                )}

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

                <DefaultDivider />

                {members?.length > 0 && (
                    <AvatarGroup size={34} members={members} maxVisible={2} />
                )}
            </div>
        </div>
    );
};

export default CalendarEventCard;
