import React from "react";
import clsx from "clsx";
import styles from "./AppEventGridCard.module.scss";
import overlay from "../../../../../../components/_cards/styles/EventCardOverlay.module.scss";
import images from "@/shared/utils/ui/images/images";
import AppEventCardDropdown from "../../../../../../components/_cards/shared/AppEventCardDropdown";
import { AppEventGridCardProps } from "./types";
import { TbCalendarEvent, TbEdit, TbHistory } from "react-icons/tb";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { LuClock, LuEllipsis, LuFolderOpen, LuMapPin } from "react-icons/lu";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import AppEventStatusBadge from "@/shared/components/primitives/badge/AppEventStatusBadge";
import { getAppEventCardDisplayData } from "@/features/events/helpers/appEventDisplay";
import { useAppEventCardActions } from "@/features/events/hooks/useAppEventCardActions";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import SaveEventButton from "@/features/events/components/SaveEventButton";

const AppEventGridCard: React.FC<AppEventGridCardProps> = ({
  event,
  currentUser,
}) => {
  const { hasValidImage, isSketch, dateRange, startDayMonth, locationLabel } =
    getAppEventCardDisplayData(event);
  const { handleEventCardAction, confirmationProps } = useAppEventCardActions();

  return (
    <>
    <CardLink
      to={event.id ? getEventViewPath(event.id) : "#"}
      linkLabel={`Ver evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={clsx(
            styles.actionsGroup,
            hasValidImage && styles.overlayActionsGroup,
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={clsx(
              styles.actionIcon,
              hasValidImage && overlay.overlayGlass,
            )}
          >
            <SaveEventButton
              id={event.id}
              isSaved={event.isSaved}
              className={
                hasValidImage && event.isSaved ? overlay.overlayGlassActive : undefined
              }
            />
          </div>
          <div
            className={clsx(
              styles.actionIcon,
              hasValidImage && overlay.overlayGlass,
            )}
          >
            <AppEventCardDropdown
              event={event}
              currentUser={currentUser}
              icon={LuEllipsis}
              buttonVariant={"ghost"}
              onAction={handleEventCardAction}
            />
          </div>
        </div>
      }
    >
      <div className={styles.cardHeaderWrapper}>
        <div
          className={clsx(styles.cardHeader, isSketch && styles.sketchHeader)}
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

          <div className={styles.statusBadgeContainer}>
            <AppEventStatusBadge status={event.status} />
          </div>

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
        </div>
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardNameTitle} title={event.name ?? undefined}>
          {event.name}
        </h3>

        <div className={styles.infoBlock}>
          <div className={styles.infoRow}>
            <LuMapPin size={16} color="#555" />
            <span>{locationLabel}</span>
          </div>
          <div className={styles.infoRow}>
            <LuClock size={16} color="#555" />
            <span>{dateRange ?? "Escolha as datas"}</span>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <LuFolderOpen size={15} color="#555" />
            <span>{event.projectCount}</span>{" "}
            <span className={clsx(styles.statText, styles.projectText)}>
              projetos
            </span>
          </div>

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
            size={26}
            label={`${event.memberCount} membro${event.memberCount !== 1 ? "s" : ""}`}
            labelClassName={styles.statText}
            style={{ marginLeft: "auto", gap: "0.3rem" }}
          />
        </div>

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={14} />
            <span>Atualizado {formatRelativeTimeFromNow(event.updatedAt)}</span>
          </div>
        )}
      </div>
    </CardLink>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AppEventGridCard;
