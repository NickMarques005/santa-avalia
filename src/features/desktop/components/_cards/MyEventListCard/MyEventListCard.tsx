import React, { useState } from "react";
import EventEvaluationProgress from "@/features/events/components/_cards/shared/EventEvaluationProgress";
import clsx from "clsx";
import styles from "./MyEventListCard.module.scss";
import action from "../../../../events/components/_cards/styles/EventCardAction.module.scss";
import { MyEventListCardProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../../../../events/components/_cards/shared/MyEventCardDropdown";
import MyEventStatusAction from "../../../../events/components/_cards/shared/MyEventStatusAction";
import ManageMyEventInlineFloatingPanel from "@/features/events/components/ManageMyEventInlineFloatingPanel";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuPencil,
  LuMapPin,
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

const MyEventListCard: React.FC<MyEventListCardProps> = ({
  event,
  currentUser,
  itemHeight,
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
  const canEditEvent = event.isUserOrganizer || event.canEditEvent || false;
  const { handleEventCardAction } = useAppEventCardActions();
  const [isManagePanelOpen, setIsManagePanelOpen] = useState(false);

  return (
    <>
    <CardLink
      to={event.id ? getEventEditPath(event.id) : "#"}
      linkLabel={`Gerenciar evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      style={itemHeight ? { height: `${itemHeight}px` } : undefined}
      actions={
        <div
          className={styles.actionsGroup}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={action.action}>
            <SaveEventButton id={event.id} isSaved={event.isSaved} />
          </div>
          {event.isPublished ? (
            <MyEventStatusAction
              event={event}
              className={action.action}
            />
          ) : (
            canEditEvent && (
              <button
                type="button"
                className={action.action}
                aria-label="Editar evento"
                onClick={() => setIsManagePanelOpen(true)}
              >
                <LuPencil size={18} color="currentColor" />
              </button>
            )
          )}
          <div className={action.action}>
            <MyEventCardDropdown
              event={event}
              currentUser={currentUser}
              buttonScheme={"neutral"}
              onAction={handleEventCardAction}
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
              <TbAlertTriangleFilled size={13} />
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
          <LuCalendarDays size={14} color="#aaa" />
          <span>{formattedDateRange ?? "Sem data definida"}</span>
        </div>

        {event.locationName && (
          <div className={styles.infoRow}>
            <LuMapPin size={14} color="#aaa" />
            <span>{event.locationName}</span>
          </div>
        )}

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={13} color="#aaa" />
            <span>
              {event.projectCount} projeto{event.projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <AvatarGroup
            members={
              event.memberAvatars?.length
                ? event.memberAvatars.map((m) => ({
                    id: m.id,
                    name: m.name,
                    avatar: m.avatar ?? undefined,
                  }))
                : undefined
            }
            count={event.memberCount}
            maxVisible={3}
            size={18}
            label={`${event.memberCount} membro${event.memberCount !== 1 ? "s" : ""}`}
            style={{ gap: "0.25rem" }}
          />
        </div>

        <EventEvaluationProgress progress={event.evaluationProgress} size="md" />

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

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={13} />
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

export default MyEventListCard;
