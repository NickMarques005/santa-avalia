import React from "react";
import clsx from "clsx";
import styles from "./EventActivityListCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { TbAlertCircle, TbAlertTriangle } from "react-icons/tb";
import { LuExternalLink, LuCheck, LuUserRound } from "react-icons/lu";
import type { EventActivityListCardProps } from "./types";
import {
  activityDefaultColorTint,
  activityEntityColorMap,
  getActivityUnreadAccent,
  ACTIVITY_UNREAD_ACCENT_COLOR,
} from "@/features/activities/constants/activity.map.colors";
import { getInitials } from "@/shared/utils/string/getInitials";
import images from "@/shared/utils/ui/images/images";
import useIsTouchDevice from "@/shared/hooks/ui/useIsTouchDevice";
import MarkupText from "@shared/components/display/text/MarkupText";

type ActionValue = "open_resource" | "mark_read" | "open_profile";

const severityClass: Record<string, string> = {
  warning: "severityWarning",
  critical: "severityCritical",
};

const EventActivityListCard = ({
  activity,
  isUnread,
  canOpenResource,
  onMarkAsRead,
  onOpenResource,
  onOpenActorProfile,
}: EventActivityListCardProps) => {
  const entityType = activity.entity?.type ?? "default";
  const tint = activityEntityColorMap[entityType] ?? activityDefaultColorTint;
  const isTouch = useIsTouchDevice();
  const canOpenProfile = Boolean(activity.actor?.username);
  const unreadAccentColor =
    ACTIVITY_UNREAD_ACCENT_COLOR[getActivityUnreadAccent(activity.id)];

  const handleSelect = (value: ActionValue) => {
    if (value === "open_resource") onOpenResource();
    if (value === "mark_read") onMarkAsRead();
    if (value === "open_profile") onOpenActorProfile();
  };

  return (
    <div
      className={clsx(
        styles.card,
        { [styles.unread]: isUnread },
        activity.severity && styles[severityClass[activity.severity]],
      )}
      style={isUnread ? ({ "--unread-accent": unreadAccentColor } as React.CSSProperties) : undefined}
    >
      <div
        className={clsx(styles.mainRow, canOpenResource && styles.clickable)}
        tabIndex={0}
        onClick={canOpenResource ? onOpenResource : undefined}
      >
        <div className={styles.avatarWrap}>
          {activity.actor?.avatarUrl ? (
            <img
              src={activity.actor.avatarUrl}
              alt=""
              className={styles.avatarImg}
            />
          ) : !activity.actor ? (
            <img
              src={images.generic_images.logo.santaavalia_icon_outline_black}
              alt="Santa Avalia"
              className={styles.systemAvatar}
            />
          ) : (
            <span className={styles.avatarInitials}>
              {getInitials(activity.actor?.name)}
            </span>
          )}
        </div>

        <div className={styles.content}>
          <div className={styles.topLine}>
            <p className={styles.message}><MarkupText message={activity.message} /></p>

            {isUnread && <span className={styles.unreadDot} />}
          </div>

          <div className={styles.bottomLine}>
            {activity.actor?.name && (
              <span className={styles.actor}>por {activity.actor.name}</span>
            )}

            {activity.actor?.name && <span className={styles.metaDot} />}

            <span className={styles.time}>
              {formatRelativeTimeFromNow(activity.createdAt)}
            </span>

            {activity.entity?.label && (
              <>
                <span className={styles.metaDot} />
                <span
                  className={styles.entityTag}
                  style={{ background: tint.bg, color: tint.text }}
                >
                  {activity.entity.label}
                </span>
              </>
            )}

            {activity.severity && activity.severity !== "info" && (
              <span className={styles.severityIcon}>
                {activity.severity === "critical" ? (
                  <TbAlertCircle size={14} />
                ) : (
                  <TbAlertTriangle size={14} />
                )}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={styles.quickActions} onClick={(e) => e.stopPropagation()}>
        <ActionDropdown<ActionValue>
          iconOnly
          ariaLabel="Mais ações"
          buttonVariant="outline"
          buttonScheme="neutral"
          radius="circle"
          showChevron={false}
          toggleDropdownClassName={clsx(
            styles.dropdownTrigger,
            isTouch && styles.dropdownTriggerVisible,
          )}
          dropdownMaxWidth={200}
          onSelect={handleSelect}
          actions={[
            ...(canOpenResource
              ? [
                  {
                    label: "Abrir recurso",
                    value: "open_resource" as const,
                    icon: LuExternalLink,
                  },
                ]
              : []),
            ...(canOpenProfile
              ? [
                  {
                    label: "Ver perfil do ator",
                    value: "open_profile" as const,
                    icon: LuUserRound,
                  },
                ]
              : []),
            ...(isUnread
              ? [
                  {
                    label: "Marcar como lida",
                    value: "mark_read" as const,
                    icon: LuCheck,
                  },
                ]
              : []),
          ]}
        />
      </div>
    </div>
  );
};

export default EventActivityListCard;
