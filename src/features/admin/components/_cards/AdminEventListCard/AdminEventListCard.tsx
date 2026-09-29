import React from "react";
import clsx from "clsx";
import styles from "./AdminEventListCard.module.scss";
import { AdminEventListCardProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import AdminEventCardDropdown from "../shared/AdminEventCardDropdown";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  LuCalendarDays,
  LuFolderOpen,
  LuUsersRound,
  LuUser,
  LuClipboardCheck,
} from "react-icons/lu";
import { TbArchive, TbHistory, TbTrash } from "react-icons/tb";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";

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
  const isBinItem = mode === "bin" && "deletedAt" in event;
  const lastActivityAt = isBinItem
    ? (event as { deletedAt: string }).deletedAt
    : event.updatedAt;
  const lastActivityLabel = isBinItem ? "Excluído" : "Atualizado";

  const handleCardClick = () => {
    if (selectionMode) onToggleSelect?.(event.id);
  };

  const cardBody = (
    <>
      <div className={styles.cardHeaderWrapper}>
        <div
          className={clsx(styles.imageSection, isDraft && styles.draftImage)}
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
        </div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.titleRow}>
          <h3 className={styles.nameTitle} title={event.name ?? undefined}>
            {event.name}
          </h3>
          {event.isArchived && (
            <span className={styles.archivedTag} title="Evento arquivado">
              <TbArchive size={12} />
              Arquivado
            </span>
          )}
        </div>

        <div className={styles.infoRow}>
          <LuCalendarDays size={14} color="#94a3b8" />
          <span>{event.periodLabel || "Sem data definida"}</span>
        </div>

        {event.organizerName && (
          <div className={styles.infoRow}>
            <LuUser size={14} color="#94a3b8" />
            <span>{event.organizerName}</span>
          </div>
        )}

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={13} color="#94a3b8" />
            <span>
              {event.projectCount ?? 0} projeto
              {event.projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsersRound size={13} color="#94a3b8" />
            <span>
              {event.memberCount ?? 0} membro
              {event.memberCount !== 1 ? "s" : ""}
            </span>
          </div>
          {event.evaluationProgress && (
            <>
              <div className={styles.statDot} aria-hidden />
              <div className={styles.statItem}>
                <LuClipboardCheck size={13} color="#94a3b8" />
                <span>
                  {event.evaluationProgress.completed}/
                  {event.evaluationProgress.total} avaliações
                </span>
              </div>
            </>
          )}
        </div>

        {lastActivityAt && (
          <div className={styles.updatedAtRow}>
            {isBinItem ? <TbTrash size={13} /> : <TbHistory size={13} />}
            <span>
              {lastActivityLabel} {formatRelativeTimeFromNow(lastActivityAt)}
            </span>
          </div>
        )}
      </div>

      <div
        className={styles.actionsGroup}
        onClick={(e) => e.stopPropagation()}
      >
        {selectionMode ? (
          <DefaultCheckbox
            checked={isSelected}
            onChange={() => onToggleSelect?.(event.id)}
            ariaLabel={`Selecionar evento ${event.name}`}
          />
        ) : (
          <AdminEventCardDropdown
            event={event}
            mode={mode}
            buttonScheme="neutral"
            onAction={onAction}
          />
        )}
      </div>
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
        onClick={handleCardClick}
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
    >
      {cardBody}
    </CardLink>
  );
};

export default AdminEventListCard;
