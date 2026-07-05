import React from "react";
import clsx from "clsx";
import styles from "./MobileMyEventListCard.module.scss";
import { MobileMyEventListCardProps } from "./types";
import type { AvailableEventAlertType } from "@/shared/types/features/event/event.item.types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../shared/MyEventCardDropdown";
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

const MobileMyEventListCard: React.FC<MobileMyEventListCardProps> = ({
  event,
  currentUser,
}) => {
  const imageUrl = event.imageUrl ?? null;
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
          className={styles.actionsGroup}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={clsx(
              styles.actionIcon,
              event.isPublished
                ? styles.actionIconClickable
                : styles.actionIconStatic,
            )}
          >
            {event.isPublished ? (
              <LuCalendar
                size={14}
                color="currentColor"
                aria-label="Ver evento público"
              />
            ) : (
              <LuPencil size={14} color="currentColor" aria-label="Rascunho" />
            )}
          </div>
          <div className={clsx(styles.actionIcon, styles.actionIconClickable)}>
            <MyEventCardDropdown
              event={event}
              currentUser={currentUser}
              onAction={(a) => console.log("action", a)}
              buttonScheme={"neutral"}
              buttonSize={"sm"}
              iconSize={18}
            />
          </div>
        </div>
      }
    >
      <div className={styles.cardHeaderWrapper}>
        <div
          className={clsx(
            styles.imageSection,
            isSketch && styles.sketchImageSection,
          )}
        >
          {hasValidImage ? (
            <img
              className={styles.eventImage}
              src={imageUrl}
              alt={event.name ?? "Evento"}
            />
          ) : (
            <div className={styles.placeholderImageContainer} aria-hidden>
              <img
                className={styles.eventImagePlaceholder}
                src={images.event_images.logo.santaavalia_event_vector_icon}
                alt="placeholder evento"
              />
            </div>
          )}

          {isSketch && (
            <div className={styles.sketchBadge}>
              <LuPencil size={9} />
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
              <div className={styles.dateBadgePlaceholder}>—</div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.nameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoRow}>
          <LuCalendarDays size={12} color="#555" />
          <span>{formattedDate ?? "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={11} color="#555" />
            <span>{event.projectCount} proj</span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsers size={11} color="#555" />
            <span>{event.memberCount} membros</span>
          </div>
          {hasPending && (
            <>
              <div className={styles.statDot} aria-hidden />
              <div className={clsx(styles.statItem, styles.pendingItem)}>
                <LuClipboardList size={11} />
                <span>{event.pendingEvaluations}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </CardLink>
  );
};

export default MobileMyEventListCard;
