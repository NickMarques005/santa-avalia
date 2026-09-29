import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import { FaUser, FaClock, FaTriangleExclamation } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import {
  NotificationData,
  NotificationType,
  FormNotificationData,
  EventInvitationNotificationData,
  EventEntryRequestNotificationData,
  TaskNotificationData,
} from "@/features/notifications/types/notification.types";
import { notificationTypeOptions } from "./constants/NotificationOptions";
import { resolveNotificationRoute } from "@/features/notifications/helpers/resolveNotificationRoute";
import styles from "./NotificationCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import StatusBadge from "@/shared/components/primitives/badge/StatusBadge";
import { NotificationCardProps } from "./types";

// Ícone por kind de tarefa (assigned usa o ícone base do tipo); demais tipos
// usam sempre o ícone de notificationTypeOptions.
const TASK_KIND_ICON: Partial<Record<TaskNotificationData["kind"], IconType>> = {
  due_soon: FaClock,
  overdue: FaTriangleExclamation,
};

// Classe CSS do card: task tem 3 variações de urgência (gradiente), demais
// tipos usam o próprio type.
function resolveCardTypeKey(
  type: NotificationType,
  content: NotificationData["properties"]["content"],
): string {
  if (type === "task") {
    return `task_${(content as TaskNotificationData).kind}`;
  }
  return type;
}

// Extrai o usuário ator do content dependendo do tipo
function resolveActor(
  type: NotificationType,
  content: NotificationData["properties"]["content"],
): { name: string; avatarUrl?: string } | null {
  if (type === "form") {
    return (content as FormNotificationData).sender ?? null;
  }
  if (type === "event_invitation") {
    return (content as EventInvitationNotificationData).invitedBy ?? null;
  }
  if (type === "event_entry_request") {
    return (content as EventEntryRequestNotificationData).requestedBy ?? null;
  }
  return null;
}

const NotificationCard = ({
  notification,
  isLastItem = false,
  onMarkAsRead,
  onNavigate,
  primaryAction,
  secondaryAction,
  dropdownOptions,
  onDropdownOptionClick,
  statusBadge,
}: NotificationCardProps) => {
  const navigate = useNavigate();
  const { id, title, message, createdAt, properties, read, requiresAction } =
    notification;
  const type = properties.type;
  const actor = resolveActor(type, properties.content);
  const cardTypeKey = resolveCardTypeKey(type, properties.content);

  const typeOption = notificationTypeOptions[type];
  const Icon =
    (type === "task" && TASK_KIND_ICON[(properties.content as TaskNotificationData).kind]) ||
    typeOption?.icon;

  // Clique no card: marca como lida (se não requer ação manual) e navega
  // para a rota correspondente ao tipo/conteúdo da notificação, se houver.
  const handleClick = useCallback(() => {
    if (!read && !requiresAction) onMarkAsRead(id);

    const route = resolveNotificationRoute(notification);
    if (!route) return;

    if (route.type === "external") {
      window.open(route.url, "_blank", "noopener,noreferrer");
      return;
    }

    navigate(route.path);
    onNavigate?.();
  }, [id, read, requiresAction, onMarkAsRead, notification, navigate, onNavigate]);

  const hasActionButtons = !statusBadge && !!(primaryAction || secondaryAction);
  const hasDropdown = !!dropdownOptions && dropdownOptions.length > 0;

  return (
    <div
      className={clsx(styles.card, styles[cardTypeKey] ?? styles.default, {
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
            {statusBadge && (
              <StatusBadge
                label={statusBadge.label}
                tone={statusBadge.tone}
                size="sm"
                className={styles.statusBadge}
              />
            )}
          </div>

          {!statusBadge && hasDropdown && (
            <div
              className={styles.dropdownContainer}
              onClick={(e) => e.stopPropagation()}
            >
              <ActionDropdown<string>
                buttonScheme="neutral"
                iconSize={16}
                dropdownMaxWidth={180}
                showChevron={false}
                actions={dropdownOptions}
                onSelect={(value) => onDropdownOptionClick?.(value)}
              />
            </div>
          )}
        </div>

        {hasActionButtons && (
          <div
            className={styles.actionsRow}
            onClick={(e) => e.stopPropagation()}
          >
            {secondaryAction && (
              <Button
                size="sm"
                scheme="neutral"
                variant="outline"
                loading={secondaryAction.loading}
                disabled={secondaryAction.disabled}
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </Button>
            )}
            {primaryAction && (
              <Button
                size="sm"
                scheme="neutral"
                variant="filled"
                loading={primaryAction.loading}
                disabled={primaryAction.disabled}
                onClick={primaryAction.onClick}
              >
                {primaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;
