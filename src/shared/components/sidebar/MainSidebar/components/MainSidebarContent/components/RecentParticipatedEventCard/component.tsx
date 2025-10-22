
import React, { useState } from "react";
import styles from "./RecentParticipatedEventCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import {
  RecentParticipatedEventCardAction,
  RecentParticipatedEventCardProps,
} from "./types";
import { useIsTruncated } from "@/shared/hooks/ui/useIsTruncated";

const RecentParticipatedEventCard: React.FC<RecentParticipatedEventCardProps> = ({
  event,
  onAction,
  navigateToEvent,
  tabIndex = 0,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };
  const handleCloseMenu = (e?: React.MouseEvent<HTMLElement>) => {
    e?.stopPropagation();
    setAnchorEl(null);
  };

  const handleSelect = (action: RecentParticipatedEventCardAction) => {
    handleCloseMenu();
    onAction?.(action, event);
  };

  const handleEventNavigation = () => {
    if (navigateToEvent && event.slug) {
      navigateToEvent(event.slug);
    }
  };

  const updated = event.updatedAt ? new Date(event.updatedAt) : null;
  const updatedLabel = updated
    ? updated.toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" })
    : "";

    const { ref: titleRef, isTruncated } = useIsTruncated<HTMLDivElement>();

  const TitleContent = (
    <div
      className={styles.title}
      aria-hidden
      ref={titleRef as React.RefObject<HTMLDivElement>}
    >
      {event.name}
    </div>
  );

  return (
    <article
      onClick={handleEventNavigation}
      className={styles.card}
      tabIndex={tabIndex}
      role="group"
      aria-label={event.name}
    >
      <div className={styles.imageContainer} aria-hidden>
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.name} className={styles.image} />
        ) : (
          <div className={styles.fallbackIcon}>
            <BaseIcon name="BiSolidCalendarEvent" size={18} color="#999" />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          {isTruncated ? (
            <Tooltip title={event.name} placement="top-start" arrow enterDelay={150}>
              <div style={{ display: "inline-block", maxWidth: "100%" }}>{TitleContent}</div>
            </Tooltip>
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
          <BaseIcon name="FaEllipsisVertical" size={16} color={"#999"} />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleCloseMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          disableScrollLock
        >
          <MenuItem onClick={() => handleSelect("view")}>Visualizar evento</MenuItem>
          <MenuItem onClick={() => handleSelect("join")}>Participar</MenuItem>
          <MenuItem onClick={() => handleSelect("settings")}>Ver configurações</MenuItem>
        </Menu>
      </div>
    </article>
  );
};

export default RecentParticipatedEventCard;