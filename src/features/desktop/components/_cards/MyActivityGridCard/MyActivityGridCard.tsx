import { useState } from "react";
import clsx from "clsx";
import styles from "./MyActivityGridCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getInitials } from "@/shared/utils/string/getInitials";
import { LuExternalLink, LuCheck, LuUserRound } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { TbAlertCircle, TbAlertTriangle } from "react-icons/tb";
import {
  activityDefaultColorTint,
  activityEntityColorMap,
} from "@/features/activities/constants/activity.map.colors";
import useIsTouchDevice from "@/shared/hooks/ui/useIsTouchDevice";
import { MyActivityGridCardProps } from "../../../../activities/components/_cards/activity-card.types";
import images from "@/shared/utils/ui/images/images";
import { resolveActivityAvatar } from "@/features/activities/constants/activity-avatar.helpers";
import MarkupText from "@shared/components/display/text/MarkupText";

type ActionValue = "open_resource" | "mark_read" | "open_profile";

const severityClass: Record<string, string> = {
  warning: "severityWarning",
  critical: "severityCritical",
};

const MyActivityGridCard = ({
  activity,
  isUnread,
  canOpenResource,
  onMarkAsRead,
  onOpenResource,
  onOpenActorProfile,
}: MyActivityGridCardProps) => {
  const entityType = activity.entity?.type ?? "default";
  const tint = activityEntityColorMap[entityType] ?? activityDefaultColorTint;
  const isTouch = useIsTouchDevice();
  const canOpenProfile = Boolean(activity.actor?.username);
  const avatarInfo = resolveActivityAvatar(activity);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      onClick={canOpenResource ? onOpenResource : undefined}
      role="button"
      tabIndex={0}
    >
      <div className={styles.header}>
        <ActivityIconWrap type={entityType} size={36} />

        <div className={styles.headerRight}>
          {activity.severity && activity.severity !== "info" && (
            <span className={styles.severityIcon}>
              {activity.severity === "critical" ? (
                <TbAlertCircle size={14} />
              ) : (
                <TbAlertTriangle size={14} />
              )}
            </span>
          )}

          <div
            className={styles.quickActions}
            onClick={(e) => e.stopPropagation()}
          >
            <ActionDropdown<ActionValue>
              iconOnly
              ariaLabel="Mais ações"
              buttonVariant="outline"
              buttonScheme="neutral"
              radius="circle"
              buttonSize="sm"
              showChevron={false}
              onOpenChange={setIsMenuOpen}
              toggleDropdownClassName={clsx(
                styles.dropdownTrigger,
                (isTouch || isMenuOpen) && styles.dropdownTriggerVisible,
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
      </div>

      <p className={styles.message}><MarkupText message={activity.message} /></p>

      {activity.entity?.label && (
        <div className={styles.entityRow}>
          <span
            className={styles.entityTag}
            style={{ background: tint.bg, color: tint.text }}
          >
            {activity.entity.label}
          </span>
        </div>
      )}

      <div className={styles.footer}>
        <div className={styles.avatarWrap}>
          {avatarInfo.kind === "actor" ? (
            avatarInfo.avatarUrl ? (
              <img
                src={avatarInfo.avatarUrl}
                alt=""
                className={styles.avatarImg}
              />
            ) : (
              <span className={styles.avatarInitials}>
                {getInitials(avatarInfo.name)}
              </span>
            )
          ) : avatarInfo.kind === "account" ? (
            <FaRegUser size={14} className={styles.accountIcon} />
          ) : (
            <img
              src={images.generic_images.logo.santaavalia_icon_outline_black}
              alt="Sistema"
              className={styles.avatarSystemIcon}
            />
          )}
        </div>

        <span className={styles.actor}>
          {avatarInfo.kind === "actor"
            ? avatarInfo.name
            : avatarInfo.kind === "account"
              ? "Sua conta"
              : "Sistema"}
        </span>
        <span className={styles.metaDot} />
        <span className={styles.time}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default MyActivityGridCard;
