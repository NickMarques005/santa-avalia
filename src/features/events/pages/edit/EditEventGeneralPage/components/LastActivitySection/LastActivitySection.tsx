import React from "react";
import { LuActivity } from "react-icons/lu";
import styles from "./LastActivitySection.module.scss";
import { LastActivitySectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import {
  countUnreadEventActivities,
  isEventActivityUnread,
} from "@/features/activities/helpers/activityLastSeen.helpers";
import ActivitiesSkeleton from "./components/ActivitiesSkeleton";
import ActivityRow from "./components/ActivityRow";
import ActivityUnreadChip from "./components/ActivityUnreadChip";
import SectionAsyncBody from "../SectionAsyncBody";
import SectionViewAllLink from "../SectionViewAllLink";

const LastActivitySection: React.FC<LastActivitySectionProps> = ({
  eventId,
  activities,
  activityLastSeen,
  unreadCount,
  maxItems = 5,
  loadState,
}) => {
  const visibleActivities = activities.slice(0, maxItems);
  const activitiesPath = CompleteCurrentEventEditPaths.ACTIVITIES.replace(":id", eventId);
  const resolvedUnreadCount =
    unreadCount ?? countUnreadEventActivities(activities, activityLastSeen);

  const headerRight = (
    <div className={styles.headerActions}>
      <ActivityUnreadChip count={resolvedUnreadCount} to={activitiesPath} />
      <SectionViewAllLink to={activitiesPath} ariaLabel="Ver todas as atividades" />
    </div>
  );

  return (
    <PageSectionCard
      title="Atividades Recentes"
      icon={LuActivity}
      iconSize={22}
      showIconWrapper={false}
      hasDivider={false}
      headerRight={headerRight}
      className={styles.section}
    >
      <div className={styles.body}>
        <SectionAsyncBody state={loadState} skeleton={<ActivitiesSkeleton />}>
          {visibleActivities.length === 0 ? (
            <EmptyStateFallback
              illustrationAlt="estado-sem-atividades-de-evento"
              illustrationSrc={images.state_images.illustrations.small_inbox_empty}
              title="Nenhuma atividade"
              description="Ainda não há atividades registradas para este evento."
              size="small"
              variant="default"
            />
          ) : (
            <ul className={styles.list}>
              {visibleActivities.map((activity) => (
                <ActivityRow
                  key={activity.id}
                  activity={activity}
                  isUnread={isEventActivityUnread(activity, activityLastSeen)}
                />
              ))}
            </ul>
          )}
        </SectionAsyncBody>
      </div>
    </PageSectionCard>
  );
};

export default LastActivitySection;
