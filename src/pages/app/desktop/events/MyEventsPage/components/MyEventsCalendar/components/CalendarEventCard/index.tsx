import { EventContentArg } from "@fullcalendar/core";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";
import { UserData } from "@/types/user/UserTypes";
import DefaultDivider from "@/shared-components/divider/DefaultDivider/index";
import { formatHourFromISOString } from "@/utils/date/formatDate";
import { AvatarGroup } from "@/shared-components/avatar/AvatarGroup/index";

interface CalendarEventCardProps {
    event: EventContentArg;
}

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
    const { title, extendedProps } = event.event;
    const { description, date, location, image, members } = extendedProps as {
        description?: string;
        location?: string;
        date?: string;
        image?: string;
        members?: UserData[];
    };

    const hasValidImage = !!image && image.trim() !== "";

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                {
                    hasValidImage && (
                        <img src={image} alt={title} className={styles.eventImage} />
                    )
                }

                <div className={styles.cardHeaderOverlay}>
                    <div className={styles.eventIconWrapper}>
                        <div className={styles.placeholderIconContainer}>
                            <BaseIcon name="FaCalendar" size={14} color="#fff" />
                        </div>
                    </div>

                    <span className={styles.title}>{title}</span>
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
                        {
                            date ?
                                formatHourFromISOString(date)
                                :
                                "Escolha uma data"
                        }
                    </span>
                </div>
                <DefaultDivider />
                {members?.length > 0 && (
                    <AvatarGroup size={30} members={members} maxVisible={2} />
                )}
            </div>
        </div>
    );
};

export default CalendarEventCard;
