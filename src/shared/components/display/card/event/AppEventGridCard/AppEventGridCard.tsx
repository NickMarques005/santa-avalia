import React from "react";
import clsx from "clsx";
import styles from "./AppEventGridCard.module.scss";
import images from "@/shared/utils/ui/images/images";
import AppEventCardDropdown from "../shared/AppEventCardDropdown";
import { AppEventGridCardProps } from "./types";
import { TbCalendarEvent, TbEdit, TbHistory } from "react-icons/tb";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { LuClock, LuEllipsis, LuFolderOpen, LuMapPin } from "react-icons/lu";
import { getEventViewPath } from "@/shared/constants/paths/app/event/eventPaths";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import { getAppEventCardDisplayData } from "@/shared/lib/event/app-event.display";

const AppEventGridCard: React.FC<AppEventGridCardProps> = ({
  event,
  currentUser,
}) => {
  const {
    hasValidImage,
    isSketch,
    dateRange,
    startDayMonth,
    locationLabel,
    statusBadge,
  } = getAppEventCardDisplayData(event);

  return (
    <CardLink
      to={event.slug ? getEventViewPath(event.slug) : "#"}
      linkLabel={`Ver evento ${event.name}`}
      className={clsx(styles.cardArticle, isSketch && styles.sketch)}
      cardBodyClassName={styles.card}
      actions={
        <div
          className={clsx(
            styles.actionsGroup,
            hasValidImage && styles.overlayActionsGroup,
          )}
        >
          <AppEventCardDropdown
            event={event}
            currentUser={currentUser}
            onAction={(a) => console.log("action", a)}
            icon={LuEllipsis}
          />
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
            members={(event.memberAvatars ?? []).map((member) => ({
              id: member.id,
              name: member.name,
              avatar: member.avatar ?? undefined,
            }))}
            maxVisible={2}
            size={22}
            label={
              event.memberCount > 0
                ? `${event.memberCount} membro${event.memberCount !== 1 ? "s" : ""}`
                : undefined
            }
            labelClassName={styles.statText}
            style={{ marginLeft: "auto", gap: "0.3rem" }}
          />
        </div>

        {event.updatedAt && (
          <div className={styles.updatedAtRow}>
            <TbHistory size={14} />
            <span>Editado {formatRelativeTimeFromNow(event.updatedAt)}</span>
          </div>
        )}
      </div>
    </CardLink>
  );
};

export default AppEventGridCard;
