import React from "react";
import clsx from "clsx";
import styles from "./MobileAppEventListCard.module.scss";
import overlay from "../../../../../../components/_cards/styles/EventCardOverlay.module.scss";
import images from "@/shared/utils/ui/images/images";
import AppEventCardDropdown from "../../../../../../components/_cards/shared/AppEventCardDropdown";
import { TbCalendarEvent, TbEdit, TbHistory } from "react-icons/tb";
import { LuCalendarDays, LuEllipsisVertical } from "react-icons/lu";
import { formatUpdatedAtLabel } from "@/shared/utils/date/formatDate";
import { formatEventDateRange } from "@/features/events/helpers/eventData.helpers";
import { getAppEventCardDisplayData } from "@/features/events/helpers/appEventDisplay";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import { MobileAppEventListCardProps } from "./types";
import { useAppEventCardActions } from "@/features/events/hooks/useAppEventCardActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import SaveEventButton from "@/features/events/components/SaveEventButton";

const MobileAppEventListCard: React.FC<MobileAppEventListCardProps> = ({
  event,
  currentUser,
}) => {
  const { hasValidImage, isSketch } = getAppEventCardDisplayData(event);
  const { handleEventCardAction, confirmationProps } = useAppEventCardActions();
  const formattedDateRange = formatEventDateRange(
    event.startDate,
    event.endDate,
  );

  return (
    <>
    <CardLink
      to={event.id ? getEventViewPath(event.id) : "#"}
      linkLabel={`Ver evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={styles.actionsGroup}
          onClick={(e) => e.stopPropagation()}
        >
          <SaveEventButton id={event.id} isSaved={event.isSaved} size="xs" />
          <AppEventCardDropdown
            event={event}
            iconSize={18}
            currentUser={currentUser}
            onAction={handleEventCardAction}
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
        </div>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.nameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <AppEventStatusBadge
          status={event.status}
          className={styles.statusBadge}
        />

        <div className={styles.infoRow}>
          <LuCalendarDays size={12} />
          <span>{formattedDateRange ?? "Sem data definida"}</span>
        </div>

        {event.updatedAt && (
          <div className={styles.infoRow}>
            <TbHistory size={12} />
            <span>{formatUpdatedAtLabel({ isoString: event.updatedAt, compact: true })}</span>
          </div>
        )}
      </div>
    </CardLink>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default MobileAppEventListCard;
