import React from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import DefaultEventActivityCard from "@/shared/components/display/card/activity/DefaultEventActivityCard";
import styles from "./LastActivitySection.module.scss";
import { LastActivitySectionProps } from "./types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { FaArrowRight, FaRegBell } from "react-icons/fa6";

const LastActivitySection: React.FC<LastActivitySectionProps> = ({
  activities,
  eventName,
  onViewAllActivities,
  onActivityClick,
  showEventName = false,
  maxItems = 5,
}) => {
  const displayLastActivities = activities.slice(0, maxItems);
  const totalActivities = activities.length;
  const unreadCount = activities.filter((a) => !a.isRead).length;
  return (
    <div className={"dashboard-card"}>
      <div className={"dashboard-card-header"}>
        <h3 className={"dashboard-card-title"}>
          <div className={"dashboard-card-icon-wrapper"}>
            <FaRegBell size={18} color="currentColor" />
          </div>
          Atividades Recentes
        </h3>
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
      </div>

      <div className={"dashboard-card-content"}>
        <div className={styles.activitiesContent}>
          <div className={styles.activitiesList}>
            <BaseList
              items={displayLastActivities}
              renderItem={(activity) => (
                <DefaultEventActivityCard
                  activity={activity}
                  eventName={eventName}
                  showEventName={showEventName}
                  compact
                  onClick={() => onActivityClick?.(activity)}
                />
              )}
              gap={8}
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
              <FaArrowRight size={14} color="currentColor" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LastActivitySection;
