import { BaseIcon } from "@/shared-components/icon/BaseIcon/index";
import { formatHourFromISOString } from "@/utils/date/formatDate";
import styles from "./styles.module.css";
import { NotificationStructure } from "@/types/features/notification/NotificationTypes";

interface NotificationCardProps {
    notification: NotificationStructure;
    isLastItem: boolean;
}

const typeMap = {
    chat: { icon: "FaMessage", gradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
    form: { icon: "FaFileLines", gradient: "linear-gradient(135deg, #9a93fb, #4245e3)" },
    event: { icon: "FaCalendarDay", gradient: "linear-gradient(135deg, #e9437a, #a32121)" },
    solicitation: { icon: "FaUserPlus", gradient: "linear-gradient(135deg, #ff7591, #d13d3f)" },
    update: { icon: "FaArrowsRotate", gradient: "linear-gradient(135deg, #ff9966, #ff5e62)" },
};

const NotificationCard = ({ notification, isLastItem }: NotificationCardProps) => {
    const { title, message, createdAt, properties, new: isNew } = notification;
    const type = properties.type;

    const iconName = typeMap[type]?.icon || "faBell";
    const backgroundGradient = typeMap[type]?.gradient || "linear-gradient(135deg, #c03354, rgb(243, 70, 70))";

    return (
        <div className={`${styles.card} ${!isLastItem ? styles.customSpacing : ""}`}>
            <div className={styles.notificationTypeBox} style={{ background: backgroundGradient }}>
                <div className={`${styles.isNew} ${!isNew ? styles.notNew : ""}`} />
                <div className={styles.typeIconContainer}>
                    <BaseIcon name={iconName} size={28} color={"white"} />
                </div>
            </div>
            <div className={styles.notificationInfoBox}>
                <div className={styles.header}>
                    <div className={styles.iconContainer}>

                    </div>
                    <div className={styles.headerText}>
                        <span className={styles.title}>{title}</span>
                        <span className={styles.date}>{createdAt ? formatHourFromISOString(createdAt) : ""}</span>
                    </div>
                </div>

                <div className={styles.contentContainer}>
                    <p className={styles.message}>{message}</p>

                    {/* Exemplo: botão de ação para aceitar convite ou responder chat */}
                    {/* <button className={styles.actionButton}>Ver detalhes</button> */}
                </div>
            </div>

        </div>
    );
};

export default NotificationCard;
