import React from "react";
import clsx from "clsx";
import styles from "./AdminEventGridCard.module.scss";
import { AdminEventGridCardProps } from "./types";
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

const AdminEventGridCard: React.FC<AdminEventGridCardProps> = ({
  event,
  mode,
  selectionMode = false,
  isSelected = false,
  isPending = false,
  onToggleSelect,
  onAction,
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
          className={clsx(styles.cardHeader, isDraft && styles.draftHeader)}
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

          {event.isArchived && (
            <div className={styles.archivedBadge} title="Evento arquivado">
              <TbArchive size={13} />
              <span>Arquivado</span>
            </div>
          )}

          {selectionMode ? (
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
          ) : (
            <div
              className={styles.actionsGroup}
              onClick={(e) => e.stopPropagation()}
            >
              <AdminEventCardDropdown
                event={event}
                mode={mode}
                onAction={onAction}
              />
            </div>
          )}
        </div>
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoRow}>
          <LuCalendarDays size={16} />
          <span>{event.periodLabel || "Sem data definida"}</span>
        </div>

        {event.organizerName && (
          <div className={styles.infoRow}>
            <LuUser size={16} />
            <span>{event.organizerName}</span>
          </div>
        )}

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={14} />
            <span>
              {event.projectCount ?? 0} projeto
              {event.projectCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className={styles.statDot} aria-hidden />
          <div className={styles.statItem}>
            <LuUsersRound size={14} />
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
    >
      {cardBody}
    </CardLink>
  );
};

export default AdminEventGridCard;
