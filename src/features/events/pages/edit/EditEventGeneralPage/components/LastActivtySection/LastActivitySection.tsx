import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import BaseList from "@/shared/components/display/list/BaseList";
import DefaultEventActivityCard from "@/features/activities/components/_cards/DefaultEventActivityCard";
import styles from "./LastActivitySection.module.scss";
import { LastActivitySectionProps } from "./types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { FaArrowRight } from "react-icons/fa6";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import {
  countUnreadEventActivities,
  isEventActivityUnread,
} from "@/features/activities/helpers/activityLastSeen.helpers";

const LastActivitySection: React.FC<LastActivitySectionProps> = ({
  activities,
  activityLastSeen,
  eventName,
  eventSlug,
  onViewAllActivities,
  onActivityClick,
  showEventName = false,
  maxItems = 5,
}) => {
  const displayLastActivities = activities.slice(0, maxItems);
  const totalActivities = activities.length;
  const unreadCount = countUnreadEventActivities(activities, activityLastSeen);

  const activitiesPath = eventSlug
    ? CompleteCurrentEventEditPaths.ACTIVITIES.replace(":slug", eventSlug)
    : undefined;

  const headerRight = (
    <div className={styles.activitiesHeaderActions}>
      {activitiesPath ? (
        <Link
          to={activitiesPath}
          className={styles.activitySeeMore}
          aria-label="Ver atividades não lidas"
        >
          <span>Não Lidas</span>
          {unreadCount > 0 && (
            <span className={styles.activitySeeMoreCount}>{unreadCount}</span>
          )}
        </Link>
      ) : (
        <button
          className={styles.activitySeeMore}
          onClick={() => onViewAllActivities?.()}
          aria-label="Ver todas as atividades"
          type="button"
        >
          <span>Não Lidas</span>
          {unreadCount > 0 && (
            <span className={styles.activitySeeMoreCount}>{unreadCount}</span>
          )}
        </button>
      )}
    </div>
  );

  return (
    <PageSectionCard title="Atividades Recentes" headerRight={headerRight}>
      <div className={styles.activitiesContent}>
        <div className={styles.activitiesList}>
          <BaseList
            items={displayLastActivities}
            renderItem={(activity) => (
              <DefaultEventActivityCard
                activity={activity}
                isUnread={isEventActivityUnread(activity, activityLastSeen)}
                eventName={eventName}
                showEventName={showEventName}
                compact
                onClick={() => onActivityClick?.(activity)}
              />
            )}
            gap={0}
            leftSidebarRenderer={(activity) => (
              <div
                className={clsx(
                  styles.timelineDot,
                  isEventActivityUnread(activity, activityLastSeen) &&
                    styles.timelineDotUnread,
                )}
              />
            )}
            leftSidebarWidth={20}
            emptyComponent={
              <EmptyStateFallback
                illustrationAlt="estado-sem-atividades-de-evento"
                illustrationSrc={
                  images.state_images.illustrations.small_inbox_empty
                }
                title="Nenhuma atividade"
                description="Ainda não há atividades registradas para este evento."
                size="small"
                variant="default"
              />
            }
            containerClassName={styles.listContainer}
            listClassName={styles.listWrapper}
          />
        </div>

        {totalActivities > maxItems && (
          <button
            className={styles.viewAllButton}
            onClick={() => onViewAllActivities?.()}
          >
            <span>Ver todas as {totalActivities} atividades</span>
            <FaArrowRight size={13} color="currentColor" />
          </button>
        )}
      </div>
    </PageSectionCard>
  );
};

export default LastActivitySection;
