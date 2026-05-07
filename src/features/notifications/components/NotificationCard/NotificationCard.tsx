import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { NotificationCardProps, NotificationType } from "./types";
import styles from "./NotificationCard.module.scss";
import { notificationTypeOptions } from "./constants/NotificationOptions";
import { hasActor } from "@/shared/types/type-guards/notifications/hasActor";
import clsx from "clsx";
import { FaUser } from "react-icons/fa6";

const NotificationCard = ({
  notification,
  isLastItem,
}: NotificationCardProps) => {
  const { title, message, createdAt, properties, read } = notification;

  const type = properties.type as NotificationType;
  const actor = hasActor(type, properties.content)
    ? properties.content.actor
    : null;

  const Icon = notificationTypeOptions[type]?.icon || "FaBell";
  const gradientClass = styles[type] || styles.default;

  return (
    <div
      className={clsx(styles.card, styles[type], {
        [styles.customSpacing]: !isLastItem,
      })}
    >
      <div className={clsx(styles.notificationTypeBox, gradientClass)}>
        <div className={`${styles.isNew} ${read ? styles.visible : ""}`} />
        <div className={styles.typeIconContainer}>
          {Icon && <Icon size={20} color="white" />}
        </div>
      </div>

      <div className={styles.notificationInfoBox}>
        <div className={styles.header}>
          {actor && (
            <div className={styles.iconContainer}>
              {actor.avatar ? (
                <img
                  src={actor.avatar}
                  alt="ícone-de-usuário"
                  className={styles.avatarImage}
                />
              ) : (
                <FaUser
                  style={{
                    borderRadius: "40%",
                  }}
                  size={14}
                  color="#333"
                />
              )}
            </div>
          )}
          <div className={styles.headerText}>
            <span className={styles.title}>{title}</span>
            <span className={styles.date}>
              {createdAt ? formatRelativeTimeFromNow(createdAt) : ""}
            </span>
          </div>
        </div>

        <div className={styles.contentContainer}>
          <p className={styles.message}>{message}</p>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
