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
import { getActivityIconInfo } from "@/features/activities/constants/activity.map.icons";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DefaultEventActivityCardProps } from "./types";
import { eventActivityScopeLabelMap } from "@/features/activities/constants/event-activity-scope.map.labels";
import { resolveActivityAvatar } from "@/features/activities/constants/activity-avatar.helpers";
import { getInitials } from "@/shared/utils/string/getInitials";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import ActivityMessage from "@/features/activities/components/ActivityMessage";
import { stripActivityMarkup } from "@/features/activities/helpers/activityMarkup.helpers";

const SEVERITY_ICON_MAP: Record<string, IconType> = {
  critical: FaCircleExclamation,
  warning: FaTriangleExclamation,
};

const DefaultEventActivityCard: React.FC<DefaultEventActivityCardProps> = ({
  activity,
  isUnread,
  eventName,
  className,
  onClick,
  showEventName = true,
  compact = false,
}) => {
  const entity = activity.entity;
  const iconInfo = getActivityIconInfo(entity?.type);
  const avatarInfo = resolveActivityAvatar(activity);

  // message é sempre presente no backend (ActivityBase.message obrigatório);
  // este fallback só cobre o caso defensivo de um valor vazio.
  const kindLabel = "Atividade";
  const scopeLabel = activity.scope
    ? eventActivityScopeLabelMap[activity.scope]
    : eventActivityScopeLabelMap["default"];

  const ActivityIcon = iconInfo.icon;

  const SeverityIcon =
    activity.severity && activity.severity !== "info"
      ? SEVERITY_ICON_MAP[activity.severity]
      : null;

  return (
    <div
      className={clsx(
        styles.cardContainer,
        { [styles.clickable]: !!onClick },
        { [styles.unread]: isUnread },
        { [styles.compact]: compact },
        className,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick ? false : undefined}
    >
      <div className={styles.card}>
        <div className={styles.leftSection}>
          {avatarInfo.kind === "actor" ? (
            <div className={styles.avatarWrapper}>
              {avatarInfo.avatarUrl ? (
                <img
                  src={avatarInfo.avatarUrl}
                  alt=""
                  className={styles.avatarImg}
                />
              ) : (
                <div className={styles.avatarFallback}>
                  <span className={styles.avatarInitials}>
                    {getInitials(avatarInfo.name)}
                  </span>
                </div>
              )}
              <ActivityIconWrap
                type={entity?.type}
                size={compact ? 20 : 22}
                className={styles.iconBadge}
              />
            </div>
          ) : (
            <div className={clsx(styles.iconContainer, styles[iconInfo.bgClass])}>
              {ActivityIcon && (
                <ActivityIcon size={compact ? 16 : 20} color="currentColor" />
              )}
            </div>
          )}

          <div className={styles.mainContent}>
            <div className={styles.titleRow}>
              <span className={styles.title} title={stripActivityMarkup(activity.message)}>
                {activity.message ? <ActivityMessage message={activity.message} /> : kindLabel}
              </span>
              <div className={styles.badgesDataRow}>
                <div className={styles.badges}>
                  {scopeLabel && (
                    <span
                      className={clsx(
                        styles.scopeBadge,
                        styles[`scope-${activity.scope ?? "default"}`],
                      )}
                    >
                      {scopeLabel}
                    </span>
                  )}
                  {SeverityIcon && (
                    <div
                      className={clsx(
                        styles.severityBadge,
                        styles[
                          `severity${activity.severity!.charAt(0).toUpperCase()}${activity.severity!.slice(1)}`
                        ],
                      )}
                    >
                      <SeverityIcon size={13} color="#fff" />
                      <span>
                        {activity.severity === "critical" ? "Crítico" : "Aviso"}
                      </span>
                    </div>
                  )}
                </div>

                <div className={styles.dataContainer}>
                  <span className={styles.timeStamp}>
                    {formatRelativeTimeFromNow(activity.createdAt)}
                  </span>

                  <div className={styles.statusContainer}>
                    {isUnread && <div className={styles.unreadIndicator} />}
                  </div>
                </div>
              </div>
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
      </div>
    </div>
  );
};

export default DefaultEventActivityCard;
