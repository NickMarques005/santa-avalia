
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { formatHourFromISOString, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./quickNotificationSection.module.css";
import { NotificationStructure } from "@/types/features/notification/notification";

interface QuickNotificationSectionProps {
    notifications: NotificationStructure[];
}

const typeMap = {
    chat: { icon: "FaMessage", color: "#00bcd4" },
    form: { icon: "FaFileLines", color: "#673ab7" },
    event: { icon: "FaCalendarDay", color: "#e91e63" },
    solicitation: { icon: "FaUserPlus", color: "#ff5722" },
    update: { icon: "FaArrowsRotate", color: "#ff9800" },
};

const QuickNotificationSection = ({ notifications }: QuickNotificationSectionProps) => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>Notificações</h2>
            </div>
            <div className={styles.list}>
                {notifications.length === 0 ? (
                    <div className={styles.empty}>Sem notificações</div>
                ) : (
                    notifications.map((notification) => {
                        const { id, title, message, createdAt, properties, new: isNew } = notification;
                        const type = properties.type;
                        const icon = typeMap[type]?.icon || "FaBell";
                        const color = typeMap[type]?.color || "#c03354";

                        return (
                            <div key={id} className={styles.card}>
                                <div className={styles.iconWrapper} style={{ backgroundColor: color }}>
                                    <BaseIcon name={icon} size={20} color="white" />
                                    {isNew && <span className={styles.newDot} />}
                                </div>
                                <div className={styles.info}>
                                    <div className={styles.headerRow}>
                                        <span className={styles.title}>{title}</span>
                                        <span className={styles.time}>{formatRelativeTimeFromNow(createdAt)}</span>
                                    </div>
                                    <p className={styles.message}>{message}</p>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default QuickNotificationSection;
