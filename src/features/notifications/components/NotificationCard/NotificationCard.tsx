import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import {
  FaUser,
  FaClock,
  FaTriangleExclamation,
  FaClipboardCheck,
  FaTrophy,
  FaCommentDots,
  FaChartColumn,
  FaFlagCheckered,
  FaUsers,
  FaCalendarCheck,
} from "react-icons/fa6";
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
import MarkupText from "@shared/components/display/text/MarkupText";
import { NotificationCardProps } from "./types";

// Ícone pelo gatilho quando ele diz mais que o tipo; senão, o ícone do tipo.
const TRIGGER_ICON: Record<string, IconType> = {
  task_due_soon: FaClock,
  task_overdue: FaTriangleExclamation,
  event_reminder_24h: FaClock,
  event_reminder_1h: FaClock,
  event_ending_soon: FaClock,
  event_lifecycle_failed: FaTriangleExclamation,
  event_progress: FaFlagCheckered,
  event_member_added: FaUsers,
  event_member_left: FaUsers,
  event_invitation_resolved: FaCalendarCheck,
  results_published: FaTrophy,
  feedback_available: FaCommentDots,
  report_ready: FaChartColumn,
};

// Gatilhos cujo sentido vale mais que o tipo: relatório pronto não é alerta, prazo acabando é aviso.
const TRIGGER_TONE: Record<string, string> = {
  report_ready: "success",
  results_published: "success",
  event_reminder_24h: "warning",
  event_reminder_1h: "warning",
  event_ending_soon: "warning",
  event_lifecycle_failed: "danger",
};

// Cor do selo: tom do gatilho; avisos genéricos do tipo "event" seguem a aba; tarefa tem 3 urgências; o resto usa o próprio tipo.
function resolveCardTypeKey({ properties, group, trigger }: NotificationData): string {
  if (TRIGGER_TONE[trigger]) return TRIGGER_TONE[trigger];
  const { type, content } = properties;
  if (type === "task") return `task_${(content as TaskNotificationData).kind}`;
  if (type !== "event") return type;
  if (group === "evaluations") return "evaluation";
  if (group === "requests") return "event_invitation";
  return "event";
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
  const { id, title, message, createdAt, properties, read, requiresAction, trigger, group, media } =
    notification;
  const type = properties.type;
  const actor = resolveActor(type, properties.content);
  const cardTypeKey = resolveCardTypeKey(notification);

  const Icon =
    TRIGGER_ICON[trigger] ??
    (group === "evaluations" ? FaClipboardCheck : notificationTypeOptions[type]?.icon);
  // Quem/sobre o quê: avatar do ator, senão o projeto, senão o evento — a imagem ocupa o círculo e o ícone vira selo.
  // Sem imagem, o próprio círculo leva o gradiente do tipo.
  const leadImage = actor?.avatarUrl ?? media?.projectImageUrl ?? media?.eventImageUrl;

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

    navigate(route.path, { state: route.state });
    onNavigate?.();
  }, [id, read, requiresAction, onMarkAsRead, notification, navigate, onNavigate]);

  const hasActionButtons = !statusBadge && !!(primaryAction || secondaryAction);
  const hasDropdown = !!dropdownOptions && dropdownOptions.length > 0;

  return (
    <div
      className={clsx(styles.card, styles[cardTypeKey] ?? styles.default, {
        [styles.customSpacing]: !isLastItem,
        [styles.unread]: !read,
      })}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
      aria-label={`${read ? "Notificação lida" : "Notificação não lida"}: ${title}`}
    >
      <div className={styles.lead}>
        {leadImage ? (
          <>
            <img src={leadImage} alt={actor?.name ?? ""} className={styles.leadImage} />
            {Icon && (
              <span className={styles.typeBadge}>
                <Icon size={10} color="white" />
              </span>
            )}
          </>
        ) : (
          <span className={styles.iconWrap}>
            {Icon ? <Icon size={18} color="white" /> : <FaUser size={16} color="white" />}
          </span>
        )}
      </div>

      <div className={styles.notificationInfoBox}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <div className={styles.titleRow}>
              <span className={styles.title}>{title}</span>
              <span className={styles.date}>
                {createdAt ? formatRelativeTimeFromNow(createdAt) : ""}
              </span>
            </div>
            {message && (
              <p className={styles.message}>
                <MarkupText message={message} />
              </p>
            )}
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

          {!read && <span className={styles.unreadDot} aria-hidden />}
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
