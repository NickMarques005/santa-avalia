import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./RecentParticipatedEventCard.module.scss";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import {
  RecentParticipatedEventCardAction,
  RecentParticipatedEventCardProps,
} from "./types";
import { useIsTruncated } from "@/shared/hooks/ui/useIsTruncated";
import { BiSolidCalendarEvent } from "react-icons/bi";
import { FaEllipsisVertical } from "react-icons/fa6";
import { getEventEditPath, getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";

const RecentParticipatedEventCard: React.FC<RecentParticipatedEventCardProps> = ({
  event,
  onAction,
  tabIndex = 0,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault(); // evita que o Link pai navegue ao clicar no menu
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleCloseMenu = () => setAnchorEl(null);

  const handleSelect = (action: RecentParticipatedEventCardAction) => {
    handleCloseMenu();
    onAction?.(action, event);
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

      <div className={styles.actions}>
        <IconButton
          size="small"
          aria-label={`Abrir menu do evento ${event.name}`}
          onClick={handleOpenMenu}
        >
          <FaEllipsisVertical size={16} color="#999" />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleCloseMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          disableScrollLock
        >
          <MenuItem onClick={() => handleSelect("view")}>
            <Link to={eventPath ?? "#"} className={styles.menuLink}>
              Visualizar evento
            </Link>
          </MenuItem>
          <MenuItem onClick={() => handleSelect("join")}>
            <Link to={eventPath ?? "#"} className={styles.menuLink}>
              Participar
            </Link>
          </MenuItem>
          <MenuItem onClick={() => handleSelect("settings")}>
            {event.id ? (
              <Link to={getEventEditPath(event.id)} className={styles.menuLink}>
                Ver configurações
              </Link>
            ) : (
              "Ver configurações"
            )}
          </MenuItem>
        </Menu>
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