import React from "react";
import clsx from "clsx";
import styles from "./MyEventGridCard.module.scss";
import { MyEventGridCardProps } from "./types";
import type { AvailableEventAlertType } from "@/shared/types/features/event/event.item.types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../shared/MyEventCardDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuUsers,
  LuPencil,
  LuClipboardList,
  LuCalendar,
} from "react-icons/lu";
import {
  formatStartDate,
  getStartDayAndMonth,
} from "@/shared/utils/event/event.helpers";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";

const ALERT_CONFIG: Record<
  AvailableEventAlertType,
  { label: string; bg: string }
> = {
  needs_evaluators: { label: "Avaliadores", bg: "rgba(245, 158, 11, 0.92)" },
  upcoming_soon: { label: "Em breve", bg: "rgba(59, 130, 246, 0.92)" },
  pending_projects: { label: "Projetos", bg: "rgba(139, 92, 246, 0.92)" },
  low_progress: { label: "Progresso", bg: "rgba(239, 68, 68, 0.92)" },
};

const MyEventGridCard: React.FC<MyEventGridCardProps> = ({
  event,
  currentUser,
}) => {
  const imageUrl = event.imageUrl ?? undefined;
  const hasValidImage = !!imageUrl;
  const isSketch = !event.isPublished;
  const startDayMonth = getStartDayAndMonth(event.startDate);
  const formattedDate = formatStartDate(event.startDate);
  const hasPending = !!event.pendingEvaluations && event.pendingEvaluations > 0;
  const alertConfig = event.alertType ? ALERT_CONFIG[event.alertType] : null;

  return (
    <CardLink
      to={event.slug ? getEventEditPath(event.slug) : "#"}
      linkLabel={`Gerenciar evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={clsx(
            styles.actionsGroup,
            hasValidImage && styles.overlayContainer,
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={clsx(
              styles.actionIcon,
              hasValidImage && styles.overlayAction,
            )}
          >
            {event.isPublished ? (
              <LuCalendar size={18} color="currentColor" />
            ) : (
              <LuPencil size={18} color="currentColor" />
            )}
          </div>
          <div
            className={clsx(
              styles.actionIcon,
              hasValidImage && styles.overlayAction,
            )}
          >
            <MyEventCardDropdown
              event={event}
              currentUser={currentUser}
              onAction={(a) => console.log("action", a)}
            />
          </div>
        </div>
      }
    >
      <div className={styles.cardHeaderWrapper}>
        <div
          className={clsx(styles.cardHeader, isSketch && styles.sketchHeader)}
        >
          {hasValidImage ? (
            <img
              className={styles.eventImage}
              src={imageUrl}
              alt={event.name ?? "Evento"}
            />
          ) : (
            <div className={styles.placeholderImageContainer}>
              <img
                className={styles.eventImagePlaceholder}
                src={images.event_images.logo.santaavalia_event_vector_icon}
                alt="PlaceholderEvento"
              />
            </div>
          )}

          {isSketch && (
            <div className={styles.sketchBadge}>
              <LuPencil size={12} />
              Rascunho
            </div>
          )}

          {alertConfig && (
            <div
              className={styles.alertBadge}
              style={{ background: alertConfig.bg }}
            >
              {alertConfig.label}
            </div>
          )}

          <div className={styles.dateBadgeContainer} aria-hidden>
            {startDayMonth ? (
              <div className={styles.dateBadge}>
                <span className={styles.dateDay}>{startDayMonth.day}</span>
                <span className={styles.dateMonth}>{startDayMonth.month}</span>
              </div>
            ) : (
              <div
                className={styles.dateBadgePlaceholder}
                title="Escolha a data"
              >
                —
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoRow}>
          <LuCalendarDays size={16} color="#aaa" />
          <span>{formattedDate ?? "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={14} color="#aaa" />
            <span>
              {event.projectCount} projeto{event.projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          {event.memberAvatars?.length ? (
            <AvatarGroup
              members={event.memberAvatars.map((m) => ({
                id: m.id,
                name: m.name,
                avatar: m.avatar ?? undefined,
              }))}
              maxVisible={3}
              size={18}
              label={`${event.memberCount}`}
              style={{ gap: "0.25rem" }}
            />
          ) : (
            <div className={styles.statItem}>
              <LuUsers size={14} color="#aaa" />
              <span>
                {event.memberCount} membro{event.memberCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>

        {hasPending && (
          <div className={styles.pendingRow}>
            <LuClipboardList size={13} />
            <span>
              {event.pendingEvaluations} avaliação
              {event.pendingEvaluations !== 1 ? "ões" : ""} pendente
              {event.pendingEvaluations !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>
    </CardLink>
  );
};

export default MyEventGridCard;
