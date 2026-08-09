import React from "react";
import clsx from "clsx";
import styles from "./DefaultActivityCard.module.scss";
import { activityEntityIconMap } from "@/features/activities/constants/activity.map.icons";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DefaultActivityCardProps } from "./types";
import {
  FaBell,
  FaCircleExclamation,
  FaTag,
  FaTriangleExclamation,
} from "react-icons/fa6";

const severityStyles: Record<string, string> = {
  info: styles.severityInfo,
  warning: styles.severityWarning,
  critical: styles.severityCritical,
};

const DefaultActivityCard: React.FC<DefaultActivityCardProps> = ({
  activity,
  className,
  onClick,
  showSeverity = true,
}) => {
  const entity = activity.entity;

  const iconInfo = activityEntityIconMap[entity?.type] ?? {
    icon: FaBell,
    bgClass: "bgDefault",
  };

  const severityClass = activity.severity
    ? severityStyles[activity.severity]
    : "";

  return (
    <div
      className={clsx(
        styles.card,
        {
          [styles.clickable]: !!onClick,
        },
        {
          [styles.unread]: !activity.isRead,
        },
        severityClass,
        className,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={clsx(styles.iconContainer, styles[iconInfo.bgClass])}>
        {iconInfo.icon && <iconInfo.icon size={20} color={"currentColor"} />}
      </div>

      <div className={styles.content}>
        <div className={styles.mainInfo}>
          <div className={styles.messageWrapper}>
            <p className={styles.message} title={activity.message}>
              {activity.message}
            </p>
            {activity.actorName && (
              <span className={styles.actor}>por {activity.actorName}</span>
            )}
          </div>

          <div className={styles.timeStamp}>
            {formatRelativeTimeFromNow(activity.createdAt)}
          </div>
        </div>

        {entity?.label && (
          <div className={styles.entityInfo}>
            <FaTag size={12} color="#9ca3af" />
            <span className={styles.entityLabel}>{entity.label}</span>
          </div>
        )}
      </div>

      {showSeverity && activity.severity && activity.severity !== "info" && (
        <div className={styles.severityIndicator}>
          {activity.severity === "critical" ? (
            <FaCircleExclamation color="currentColor" />
          ) : (
            <FaTriangleExclamation color="currentColor" />
          )}
        </div>
      )}

      {/* Unread Dot */}
      {!activity.isRead && <div className={styles.unreadDot} />}
    </div>
  );
};

export default DefaultActivityCard;
