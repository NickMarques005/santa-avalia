import React from "react";
import clsx from "clsx";
import styles from "./AppEventListCard.module.scss";
import overlay from "../../../../../../components/_cards/styles/EventCardOverlay.module.scss";
import images from "@/shared/utils/ui/images/images";
import AppEventCardDropdown from "../../../../../../components/_cards/shared/AppEventCardDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { AppEventListCardProps } from "./types";
import { TbCalendarEvent, TbEdit, TbHistory } from "react-icons/tb";
import {
  LuClock,
  LuEllipsisVertical,
  LuFolderOpen,
  LuMapPin,
} from "react-icons/lu";
import { formatUpdatedAtLabel } from "@/shared/utils/date/formatDate";
import { getAppEventCardDisplayData } from "@/features/events/helpers/appEventDisplay";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import { useAppEventCardActions } from "@/features/events/hooks/useAppEventCardActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import SaveEventButton from "@/features/events/components/SaveEventButton";

const AppEventListCard: React.FC<AppEventListCardProps> = ({
  event,
  currentUser,
  compact = false,
}) => {
  const { hasValidImage, isSketch, dateRange, startDayMonth, locationLabel } =
    getAppEventCardDisplayData(event);
  const { handleEventCardAction, confirmationProps } = useAppEventCardActions();

  return (
    <>
    <CardLink
      to={event.id ? getEventViewPath(event.id) : "#"}
      linkLabel={`Ver evento ${event.name}`}
      className={clsx(
        styles.cardArticle,
        isSketch && styles.sketch,
        compact && styles.compact,
      )}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={clsx(styles.actionsGroup)}
          onClick={(e) => e.stopPropagation()}
        >
          <SaveEventButton
            id={event.id}
            isSaved={event.isSaved}
            size={compact ? "xs" : "sm"}
          />
          <AppEventCardDropdown
            event={event}
            iconSize={compact ? 16 : 18}
            currentUser={currentUser}
            onAction={handleEventCardAction}
            buttonScheme="neutral"
            icon={LuEllipsisVertical}
            buttonSize={compact ? "xs" : "sm"}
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
          {!compact && (
            <div
              className={clsx(
                styles.headerTopLeftIcon,
                hasValidImage && styles.overlayIconButton,
              )}
            >
              <div
                className={clsx(
                  styles.placeholderIconContainer,
                  hasValidImage && overlay.overlayGlass,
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
          )}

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

          {!compact && (
            <div className={styles.statusBadgeContainer}>
              <AppEventStatusBadge status={event.status} />
            </div>
          )}

          {!compact && (
            <div className={styles.dateBadgeContainer} aria-hidden>
              {startDayMonth ? (
                <div className={styles.dateBadge}>
                  <div className={styles.dateDay}>{startDayMonth.day}</div>
                  <div className={styles.dateMonth}>{startDayMonth.month}</div>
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
          )}
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
            {event.name}
          </h3>
        </div>

        {!compact && (
          <div className={styles.infoBlock}>
            <div className={styles.infoRow}>
              <LuMapPin size={15} color="#555" />
              <span>{locationLabel}</span>
            </div>
            <div className={styles.infoRow}>
              <LuClock size={15} color="#555" />
              <span>{dateRange ?? "Escolha as datas"}</span>
            </div>
          </div>
        )}

        <div className={styles.statsRow}>
          {!compact && (
            <div className={styles.statItem}>
              <LuFolderOpen size={14} color="#555" />
              <span>{event.projectCount}</span>{" "}
              <span className={clsx(styles.statText, styles.projectText)}>
                projetos
              </span>
            </div>
          )}

          <AvatarGroup
            members={
              event.memberAvatars?.length
                ? event.memberAvatars.map((member) => ({
                    id: member.id,
                    name: member.name,
                    avatar: member.avatar ?? undefined,
                  }))
                : undefined
            }
            count={event.memberCount}
            maxVisible={2}
            size={compact ? 20 : 26}
            hasLabel={!compact}
            label={
              !compact
                ? `${event.memberCount} membro${event.memberCount !== 1 ? "s" : ""}`
                : undefined
            }
            labelClassName={styles.statText}
            style={{ gap: "0.4rem" }}
          />
        </div>

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={13} />
            <span>{formatUpdatedAtLabel({ isoString: event.updatedAt })}</span>
          </div>
        )}
      </div>
    </CardLink>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AppEventListCard;