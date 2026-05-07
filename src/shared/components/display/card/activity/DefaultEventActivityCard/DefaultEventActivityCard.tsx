import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import {
  FaCalendar,
  FaTag,
  FaCircleExclamation,
  FaTriangleExclamation,
} from "react-icons/fa6";
import styles from "./DefaultEventActivityCard.module.scss";
import { activityEntityIconMap } from "@/shared/constants/component/activity.map.icons";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DefaultEventActivityCardProps } from "./types";
import { activityKindLabelMap } from "@/shared/constants/component/activity-kind.map.labels";
import { eventActivityScopeLabelMap } from "@/shared/constants/component/event-activity-scope.map.labels";

const SEVERITY_ICON_MAP: Record<string, IconType> = {
  critical: FaCircleExclamation,
  warning: FaTriangleExclamation,
};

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
    icon: undefined,
    bgClass: "bgDefault",
  };

  const kindLabel = activity.kind
    ? activityKindLabelMap[activity.kind]
    : "Atividade";
  const scopeLabel = activity.scope
    ? eventActivityScopeLabelMap[activity.scope]
    : eventActivityScopeLabelMap["default"];

  // iconInfo.icon é IconType (já migrado no activity.map.icons)
  const ActivityIcon = iconInfo.icon;

  const SeverityIcon =
    activity.severity && activity.severity !== "info"
      ? SEVERITY_ICON_MAP[activity.severity]
      : null;

  return (
    <div
      className={clsx(
        styles.card,
        { [styles.clickable]: !!onClick },
        { [styles.unread]: !activity.isRead },
        { [styles.compact]: compact },
        className,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick ? false : undefined}
    >
      <div className={styles.leftSection}>
        <div className={clsx(styles.iconContainer, styles[iconInfo.bgClass])}>
          {ActivityIcon && (
            <ActivityIcon size={compact ? 16 : 20} color="currentColor" />
          )}
        </div>

        <div className={styles.mainContent}>
          <div className={styles.titleRow}>
            <h4 className={styles.title} title={activity.message}>
              {activity.message || kindLabel}
            </h4>
            {scopeLabel && (
              <span className={styles.scopeBadge}>{scopeLabel}</span>
            )}
          </div>

          {!compact && (
            <div className={styles.metaRow}>
              {showEventName && eventName && (
                <div className={styles.metaItem}>
                  <FaCalendar size={12} color="#9ca3af" />
                  <span className={styles.metaLabel}>{eventName}</span>
                </div>
              )}
              {entity?.label && (
                <div className={styles.metaItem}>
                  <FaTag size={12} color="#9ca3af" />
                  <span className={styles.metaLabel}>{entity.label}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.timeStamp}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </div>

        <div className={styles.statusContainer}>
          {SeverityIcon && (
            <div
              className={clsx(
                styles.severityBadge,
                styles[
                  `severity${activity.severity!.charAt(0).toUpperCase()}${activity.severity!.slice(1)}`
                ],
              )}
            >
              <SeverityIcon size={14} color="#fff" />
              <span>
                {activity.severity === "critical" ? "Crítico" : "Aviso"}
              </span>
            </div>
          )}
          {!activity.isRead && <div className={styles.unreadIndicator} />}
        </div>
      </div>
    </div>
  );
};

export default DefaultEventActivityCard;
