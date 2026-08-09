import React from "react";
import clsx from "clsx";
import styles from "./MyEventGridCard.module.scss";
import { MyEventGridCardProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import MyEventCardDropdown from "../shared/MyEventCardDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuPencil,
  LuClipboardList,
  LuCalendar,
} from "react-icons/lu";
import { TbAlertTriangleFilled, TbHistory } from "react-icons/tb";
import {
  formatEventDateRange,
  getStartDayAndMonth,
} from "@/features/events/helpers/eventData.helpers";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";

const MyEventGridCard: React.FC<MyEventGridCardProps> = ({
  event,
  currentUser,
}) => {
  const imageUrl = event.imageUrl ?? undefined;
  const hasValidImage = !!imageUrl;
  const isSketch = !event.isPublished;
  const startDayMonth = getStartDayAndMonth(event.startDate);
  const formattedDateRange = formatEventDateRange(
    event.startDate,
    event.endDate,
  );
  const hasPending = !!event.pendingEvaluations && event.pendingEvaluations > 0;
  const hasAlerts = !!event.alertCount && event.alertCount > 0;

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

          <AppEventStatusBadge
            status={event.status}
            className={styles.statusBadgePosition}
          />

          {hasAlerts && (
            <div
              className={styles.alertBadge}
              title={`${event.alertCount} pendência${event.alertCount !== 1 ? "s" : ""} neste evento`}
            >
              <TbAlertTriangleFilled size={15} />
              <span>{`${event.alertCount} pendência${event.alertCount !== 1 ? "s" : ""}`}</span>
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
          <LuCalendarDays size={16} />
          <span>{formattedDateRange ?? "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={14} />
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
            size={20}
            label={`+${event.memberCount}`}
            style={{ gap: "0.25rem" }}
          />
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

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={13} />
            <span>Atualizado {formatRelativeTimeFromNow(event.updatedAt)}</span>
          </div>
        )}
      </div>
    </CardLink>
  );
};

export default MyEventGridCard;
