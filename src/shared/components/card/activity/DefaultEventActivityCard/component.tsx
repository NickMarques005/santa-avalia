import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./DefaultEventActivityCard.module.scss";
import { activityEntityIconMap } from "@/shared/constants/component/activity.map.icons";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DefaultEventActivityCardProps } from "./types";
import { activityKindLabelMap } from "@/shared/constants/component/activity-kind.map.labels";
import { activityScopeLabelMap } from "@/shared/constants/component/activity-scope.map.labels";


const DefaultEventActivityCard: React.FC<DefaultEventActivityCardProps> = ({
  activity,
  eventName,
  className,
  onClick,
  showEventName = true,
  compact = false,
}) => {
  const entity = activity.entity;
  const iconInfo = activityEntityIconMap[entity?.type || "unknown"] ?? {
    name: "FaBell",
    bgClass: "bgDefault",
  };

  const kindLabel = activity.kind ? activityKindLabelMap[activity.kind] : "Atividade";
  const scopeLabel = activity.scope ? activityScopeLabelMap[activity.scope] : null;

  return (
    <div
      className={clsx(
        styles.card,
        { [styles.clickable]: !!onClick },
        { [styles.unread]: !activity.isRead },
        { [styles.compact]: compact },
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {/* Icon + Main Info */}
      <div className={styles.leftSection}>
        <div className={clsx(styles.iconContainer, styles[iconInfo.bgClass])}>
          <BaseIcon name={iconInfo.name} size={compact ? 16 : 20} color="#ffffff" />
        </div>

        <div className={styles.mainContent}>
          <div className={styles.titleRow}>
            <h4 className={styles.title} title={activity.title}>
              {activity.title || kindLabel}
            </h4>
            {scopeLabel && (
              <span className={styles.scopeBadge}>
                {scopeLabel}
              </span>
            )}
          </div>

          {activity.description && (
            <p
              className={styles.description}
              title={activity.description}
            // reduz linhas no compact via classe .compact no CSS
            >
              {activity.description}
            </p>
          )}

          <div className={styles.metaRow}>
            {showEventName && eventName && (
              <div className={styles.metaItem}>
                <BaseIcon name="FaCalendar" size={12} color="#9ca3af" />
                <span>{eventName}</span>
              </div>
            )}

            {entity?.label && (
              <div className={styles.metaItem}>
                <BaseIcon name="FaTag" size={12} color="#9ca3af" />
                <span>{entity.label}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Time & Status */}
      <div className={styles.rightSection}>
        <div className={styles.timeStamp}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </div>

        <div className={styles.statusContainer}>
          {activity.severity && activity.severity !== "info" && (
            <div
              className={clsx(
                styles.severityBadge,
                styles[`severity${activity.severity.charAt(0).toUpperCase()}${activity.severity.slice(1)}`]
              )}
            >
              <BaseIcon
                name={activity.severity === "critical" ? "FaExclamationCircle" : "FaExclamationTriangle"}
                size={14}
                color="#fff"
              />
              <span>{activity.severity === "critical" ? "Crítico" : "Aviso"}</span>
            </div>
          )}

          {!activity.isRead && <div className={styles.unreadIndicator} />}
        </div>
      </div>
    </div>
  );
};

export default DefaultEventActivityCard;