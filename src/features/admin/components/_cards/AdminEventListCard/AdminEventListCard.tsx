import React from "react";
import clsx from "clsx";
import styles from "./AdminEventListCard.module.scss";
import { AdminEventListCardProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import AdminEventCardDropdown from "../shared/AdminEventCardDropdown";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuUsersRound,
  LuClipboardCheck,
  LuArchive,
} from "react-icons/lu";
import { TbHistory, TbTrash } from "react-icons/tb";
import { getStartDayAndMonth } from "@/features/events/helpers/eventData.helpers";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";

const AdminEventListCard: React.FC<AdminEventListCardProps> = ({
  event,
  mode,
  selectionMode = false,
  isSelected = false,
  isPending = false,
  onToggleSelect,
  onAction,
  itemHeight,
}) => {
  const imageUrl = event.imageUrl ?? undefined;
  const hasValidImage = !!imageUrl;
  const isDraft = !event.isPublished;
  const startDayMonth = getStartDayAndMonth(event.startDate);
  const isBinItem = mode === "bin" && "deletedAt" in event;
  const lastActivityAt = isBinItem
    ? (event as { deletedAt: string }).deletedAt
    : event.updatedAt;
  const lastActivityLabel = isBinItem ? "Excluído" : "Atualizado";

  const cardBody = (
    <>
      <div className={styles.cardHeaderWrapper}>
        <div
          className={clsx(
            styles.imageSection,
            isDraft && styles.draftImageSection,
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
            className={styles.statusBadgePosition}
          />

          {event.isArchived && (
            <div className={styles.archivedBadge} title="Evento arquivado">
              <LuArchive size={13} />
              <span>Arquivado</span>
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
          <span>{event.periodLabel || "Sem data definida"}</span>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={13} color="#aaa" />
            <span>
              {event.projectCount ?? 0} projeto
              {event.projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsersRound size={13} color="#aaa" />
            <span>
              {event.memberCount ?? 0} membro
              {event.memberCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {event.evaluationProgress && (
          <div className={styles.progressRow}>
            <LuClipboardCheck size={13} />
            <span>
              {event.evaluationProgress.completed}/
              {event.evaluationProgress.total} avaliações concluídas
            </span>
          </div>
        )}

        {lastActivityAt && (
          <div className={styles.updatedAtRow}>
            {isBinItem ? <TbTrash size={13} /> : <TbHistory size={13} />}
            <span>
              {lastActivityLabel} {formatRelativeTimeFromNow(lastActivityAt)}
            </span>
          </div>
        )}
      </div>

      {selectionMode && (
        <div
          className={styles.selectionCheckbox}
          onClick={(e) => e.stopPropagation()}
        >
          <DefaultCheckbox
            checked={isSelected}
            onChange={() => onToggleSelect?.(event.id)}
            ariaLabel={`Selecionar evento ${event.name}`}
          />
        </div>
      )}
    </>
  );

  if (selectionMode) {
    return (
      <article
        className={clsx(
          styles.cardArticle,
          styles.selectable,
          isSelected && styles.selected,
          isPending && styles.pending,
        )}
        style={itemHeight ? { height: `${itemHeight}px` } : undefined}
        onClick={() => onToggleSelect?.(event.id)}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
      >
        <div className={styles.card}>{cardBody}</div>
      </article>
    );
  }

  return (
    <CardLink
      to={event.id ? getEventEditPath(event.id) : "#"}
      linkLabel={`Gerenciar evento ${event.name}`}
      className={clsx(styles.cardArticle, isPending && styles.pending)}
      cardBodyClassName={styles.card}
      style={itemHeight ? { height: `${itemHeight}px` } : undefined}
      actions={
        <div
          className={styles.actionsGroup}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={clsx(styles.actionIcon, styles.actionIconClickable)}>
            <AdminEventCardDropdown
              event={event}
              mode={mode}
              buttonScheme="neutral"
              onAction={onAction}
            />
          </div>
        </div>
      }
    >
      {cardBody}
    </CardLink>
  );
};

export default AdminEventListCard;
