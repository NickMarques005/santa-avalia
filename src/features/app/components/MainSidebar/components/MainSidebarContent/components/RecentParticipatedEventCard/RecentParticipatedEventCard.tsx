import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./RecentParticipatedEventCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import {
  RecentParticipatedEventCardAction,
  RecentParticipatedEventCardProps,
} from "./types";
import { useIsTruncated } from "@/shared/hooks/ui/useIsTruncated";
import { BiSolidCalendarEvent } from "react-icons/bi";
import { LuCalendarCheck, LuEye, LuSettings } from "react-icons/lu";
import { getEventEditPath, getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";

// Fora do componente para não recriar a cada render
const cardActions: ActionDropdownOption<RecentParticipatedEventCardAction>[] = [
  { label: "Visualizar evento", value: "view", icon: LuEye },
  { label: "Participar", value: "join", icon: LuCalendarCheck },
  { label: "Ver configurações", value: "settings", icon: LuSettings },
];

const RecentParticipatedEventCard: React.FC<RecentParticipatedEventCardProps> = ({
  event,
  onAction,
  tabIndex = 0,
}) => {
  const navigate = useNavigate();

  const handleSelect = (action: RecentParticipatedEventCardAction) => {
    onAction?.(action, event);
    if (!event.id) return;
    navigate(action === "settings" ? getEventEditPath(event.id) : getEventViewPath(event.id));
  };

  const updated = event.updatedAt ? new Date(event.updatedAt) : null;
  const updatedLabel = updated
    ? updated.toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" })
    : "";

  const { ref: titleRef, isTruncated } = useIsTruncated<HTMLDivElement>();

  const TitleContent = (
    <div
      className={styles.title}
      ref={titleRef as React.RefObject<HTMLDivElement>}
    >
      {event.name}
    </div>
  );

  // Sem id não dá para montar um link — renderiza sem navegação
  const eventPath = event.id ? getEventViewPath(event.id) : null;

  const cardContent = (
    <>
      <div className={styles.imageContainer} aria-hidden>
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.name} className={styles.image} />
        ) : (
          <div className={styles.fallbackIcon}>
            <BiSolidCalendarEvent size={18} color="#999" />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          {isTruncated ? (
            <MuiTooltip
              title={event.name}
              placement="top-start"
              arrow
              enterDelay={150}
              wrapperStyle={{ display: "inline-block", maxWidth: "100%" }}
            >
              {TitleContent}
            </MuiTooltip>
          ) : (
            TitleContent
          )}
          <div className={styles.meta}>{updatedLabel}</div>
        </div>
      </div>

      {/* O card é um <Link>: o clique no menu não pode navegar por conta própria */}
      <div className={styles.actions} onClickCapture={(e) => e.preventDefault()}>
        <ActionDropdown<RecentParticipatedEventCardAction>
          iconOnly
          showChevron={false}
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="sm"
          radius="circle"
          actions={cardActions}
          onSelect={handleSelect}
          ariaLabel={`Abrir menu do evento ${event.name}`}
        />
      </div>
    </>
  );

  // Card inteiro é um link quando tem slug
  if (eventPath) {
    return (
      <Link
        to={eventPath}
        className={styles.card}
        tabIndex={tabIndex}
        aria-label={event.name}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <article
      className={styles.card}
      tabIndex={tabIndex}
      aria-label={event.name}
    >
      {cardContent}
    </article>
  );
};

export default RecentParticipatedEventCard;