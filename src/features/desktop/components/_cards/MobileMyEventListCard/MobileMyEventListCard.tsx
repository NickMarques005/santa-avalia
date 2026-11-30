import React, { useState } from "react";
import clsx from "clsx";
import styles from "./MobileMyEventListCard.module.scss";
import { MobileMyEventListCardProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../../../../events/components/_cards/shared/MyEventCardDropdown";
import MyEventStatusAction from "../../../../events/components/_cards/shared/MyEventStatusAction";
import ManageMyEventInlineFloatingPanel from "@/features/events/components/ManageMyEventInlineFloatingPanel";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuUsers,
  LuPencil,
  LuClipboardList,
} from "react-icons/lu";
import { TbAlertTriangleFilled, TbHistory } from "react-icons/tb";
import {
  formatEventDateRange,
  getStartDayAndMonth,
} from "@/features/events/helpers/eventData.helpers";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import { useAppEventCardActions } from "@/features/events/hooks/useAppEventCardActions";
import SaveEventButton from "@/features/events/components/SaveEventButton";

const MobileMyEventListCard: React.FC<MobileMyEventListCardProps> = ({
  event,
  currentUser,
}) => {
  const imageUrl = event.imageUrl ?? null;
  const hasValidImage = !!imageUrl;
  const isSketch = !event.isPublished;
  const startDayMonth = getStartDayAndMonth(event.startDate);
  const formattedDateRange = formatEventDateRange(
    event.startDate,
    event.endDate,
  );
  const hasPending = !!event.pendingEvaluations && event.pendingEvaluations > 0;
  const hasAlerts = !!event.alertCount && event.alertCount > 0;
  const { handleEventCardAction } = useAppEventCardActions();
  const [isManagePanelOpen, setIsManagePanelOpen] = useState(false);

  return (
    <>
    <CardLink
      to={event.id ? getEventEditPath(event.id) : "#"}
      linkLabel={`Gerenciar evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={styles.actionsGroup}
          onClick={(e) => e.stopPropagation()}
        >
          {event.isPublished ? (
            <MyEventStatusAction
              event={event}
              iconSize={14}
              className={clsx(styles.actionIcon, styles.actionIconClickable)}
            />
          ) : (
            <button
              type="button"
              className={clsx(styles.actionIcon, styles.actionIconClickable)}
              aria-label="Editar evento"
              onClick={() => setIsManagePanelOpen(true)}
              style={{ padding: 0, font: "inherit" }}
            >
              <LuPencil size={14} color="currentColor" />
            </button>
          )}
          <div className={clsx(styles.actionIcon, styles.actionIconClickable)}>
            <SaveEventButton id={event.id} isSaved={event.isSaved} size="xs" iconSize={14} />
          </div>
          <div className={clsx(styles.actionIcon, styles.actionIconClickable)}>
            <MyEventCardDropdown
              event={event}
              currentUser={currentUser}
              onAction={handleEventCardAction}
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

          <AppEventStatusBadge
            status={event.status}
            isArchived={event.isArchived}
            className={styles.statusBadgePosition}
          />

          {hasAlerts && (
            <div
              className={styles.alertBadge}
              title={`${event.alertCount} pendência${event.alertCount !== 1 ? "s" : ""} neste evento`}
            >
              <TbAlertTriangleFilled size={11} />
              <span>{event.alertCount}</span>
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
          <span>{formattedDateRange ?? "Sem data definida"}</span>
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

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={11} />
            <span>Atualizado {formatRelativeTimeFromNow(event.updatedAt)}</span>
          </div>
        )}
      </div>
    </CardLink>

    <ManageMyEventInlineFloatingPanel
      event={event}
      isOpen={isManagePanelOpen}
      onClose={() => setIsManagePanelOpen(false)}
    />
    </>
  );
};

export default MobileMyEventListCard;
