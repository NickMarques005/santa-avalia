import React from "react";
import clsx from "clsx";
import styles from "./MobileAppEventListCard.module.scss";
import images from "@/shared/utils/ui/images/images";
import AppEventCardDropdown from "../shared/AppEventCardDropdown";
import { TbCalendarEvent, TbEdit, TbHistory } from "react-icons/tb";
import { LuEllipsisVertical, LuFolderOpen } from "react-icons/lu";
import { formatEditedAtLabel } from "@/shared/utils/date/formatDate";
import { getAppEventCardDisplayData } from "@/shared/lib/event/app-event.display";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import { MobileAppEventListCardProps } from "./types";

const MobileAppEventListCard: React.FC<MobileAppEventListCardProps> = ({
  event,
  currentUser,
}) => {
  const { hasValidImage, isSketch, startDayMonth, statusBadge } =
    getAppEventCardDisplayData(event);

  return (
    <CardLink
      to={event.slug ? getEventViewPath(event.slug) : "#"}
      linkLabel={`Ver evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div className={styles.actionsGroup}>
          <AppEventCardDropdown
            event={event}
            iconSize={14}
            currentUser={currentUser}
            onAction={(a) => console.log("action", a)}
            buttonScheme={"neutral"}
            icon={LuEllipsisVertical}
            buttonSize="xs"
            buttonVariant="ghost"
          />
        </div>
      }
    >
      <div className={styles.thumbnailWrapWrapper}>
        <div
          className={clsx(
            styles.thumbnailWrap,
            isSketch && styles.sketchThumbnail,
          )}
        >
          <div
            className={clsx(
              styles.headerTopLeftIcon,
              hasValidImage && styles.overlayIconButton,
            )}
          >
            <div
              className={clsx(
                styles.placeholderIconContainer,
                hasValidImage && styles.overlayIconContainer,
              )}
            >
              {event.isPublished ? (
                <TbCalendarEvent
                  color="currentColor"
                  className={styles.placeholderIcon}
                />
              ) : (
                <TbEdit
                  color="currentColor"
                  className={styles.placeholderIcon}
                />
              )}
            </div>
          </div>

          {hasValidImage ? (
            <img
              className={styles.eventImage}
              src={event.imageUrl as string}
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

          {statusBadge && (
            <div className={styles.statusBadgeContainer}>
              <span
                className={clsx(
                  styles.statusBadge,
                  styles[statusBadge.className],
                )}
              >
                {statusBadge.label}
              </span>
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

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={11} color="#999" />
            <span>{event.projectCount} proj</span>
          </div>

          {event.updatedAt && (
            <>
              <div className={styles.statDot} aria-hidden />
              <div className={styles.statItem}>
                <TbHistory size={11} />
                <span>{formatEditedAtLabel(event.updatedAt)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </CardLink>
  );
};

export default MobileAppEventListCard;