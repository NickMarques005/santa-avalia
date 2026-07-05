import { useCallback } from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa6";
import { LuCheck } from "react-icons/lu";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import {
  NotificationData,
  NotificationType,
  ChatNotificationData,
  FormNotificationData,
  EventInvitationNotificationData,
} from "@/shared/types/features/notification/notification.types";
import { notificationTypeOptions } from "./constants/NotificationOptions";
import styles from "./NotificationCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";

interface NotificationCardProps {
  notification: NotificationData;
  isLastItem?: boolean;
  onMarkAsRead: (id: string) => void;
}

type NotificationCardAction = "mark_read";

// Extrai o usuário ator do content dependendo do tipo
function resolveActor(
  type: NotificationType,
  content: NotificationData["properties"]["content"],
): { name: string; avatarUrl?: string } | null {
  if (type === "chat") {
    return (content as ChatNotificationData).sender ?? null;
  }
  if (type === "form") {
    return (content as FormNotificationData).sender ?? null;
  }
  if (type === "event_invitation") {
    return (content as EventInvitationNotificationData).invitedBy ?? null;
  }
  return null;
}

const NotificationCard = ({
  notification,
  isLastItem = false,
  onMarkAsRead,
}: NotificationCardProps) => {
  const { id, title, message, createdAt, properties, read, requiresAction } =
    notification;
  const type = properties.type;
  const actor = resolveActor(type, properties.content);

  const typeOption = notificationTypeOptions[type];
  const Icon = typeOption?.icon;

  // Clique no card: só marca como lida se NÃO requer ação manual
  const handleClick = useCallback(() => {
    if (!read && !requiresAction) onMarkAsRead(id);
  }, [id, read, requiresAction, onMarkAsRead]);

  const handleDropdownSelect = useCallback(
    (action: NotificationCardAction) => {
      if (action === "mark_read") onMarkAsRead(id);
    },
    [id, onMarkAsRead],
  );

  // Dropdown visível apenas quando a notificação requer ação manual e ainda não foi lida
  const showDropdown = requiresAction && !read;

  return (
    <div
      className={clsx(styles.card, styles[type] ?? styles.default, {
        [styles.customSpacing]: !isLastItem,
      })}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
      aria-label={`${read ? "Notificação lida" : "Notificação não lida"}: ${title}`}
    >
      <div className={styles.notificationTypeBox}>
        <div className={clsx(styles.isNew, { [styles.visible]: !read })} />
        <div className={styles.typeIconContainer}>
          {Icon && <Icon size={22} color="white" />}
        </div>
      </div>

      <div className={styles.notificationInfoBox}>
        <div className={styles.header}>
          {actor && (
            <div className={styles.iconContainer}>
              {actor.avatarUrl ? (
                <img
                  src={actor.avatarUrl}
                  alt={actor.name}
                  className={styles.avatarImage}
                />
              ) : (
                <FaUser size={14} color="#333" />
              )}
            </div>
          )}
          <div className={styles.headerText}>
            <span className={styles.title}>{title}</span>
            {message && <p className={styles.message}>{message}</p>}
            <span className={styles.date}>
              {createdAt ? formatRelativeTimeFromNow(createdAt) : ""}
            </span>
          </div>

          {showDropdown && (
            <div
              className={styles.dropdownContainer}
              onClick={(e) => e.stopPropagation()}
            >
              <ActionDropdown<NotificationCardAction>
                buttonScheme={"white"}
                iconSize={16}
                dropdownMaxWidth={180}
                actions={[
                  {
                    value: "mark_read",
                    label: "Marcar como lida",
                    icon: LuCheck,
                  },
                ]}
                onSelect={handleDropdownSelect}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
