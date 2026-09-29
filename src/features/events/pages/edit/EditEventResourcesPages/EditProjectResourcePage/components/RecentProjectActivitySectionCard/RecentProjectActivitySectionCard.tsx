import React, { useMemo } from "react";
import { LuArrowRight, LuActivity } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import { EventActivity } from "@/features/activities/types/activity.types";
import { PROJECT_ACTIVITY_MAX_VISIBLE } from "../../constants/projectActivity.constants";
import { buildActivitiesLinkProps } from "@/features/events/helpers/buildActivitiesLinkProps.helper";
import styles from "./RecentProjectActivitySectionCard.module.scss";
import RecentProjectActivityItem from "./components/RecentProjectActivityItem";

interface RecentProjectActivitySectionCardProps {
  activities: EventActivity[];
  eventId?: string | null;
}

const RecentProjectActivitySectionCard: React.FC<RecentProjectActivitySectionCardProps> = ({
  activities,
  eventId,
}) => {
  const visibleActivities = useMemo(
    () => activities.slice(0, PROJECT_ACTIVITY_MAX_VISIBLE),
    [activities],
  );
  const activitiesLinkProps = buildActivitiesLinkProps(eventId);

  return (
    <PageSectionCard title="Atividade Recente">
      <div className={styles.list}>
        {visibleActivities.map((activity) => (
          <RecentProjectActivityItem key={activity.id} activity={activity} />
        ))}

        {activities.length === 0 && (
          <EmptyStateFallback
            size="compact"
            icon={<LuActivity aria-hidden="true" />}
            title="Sem atividade"
            description="Nenhuma atividade registrada ainda."
          />
        )}
      </div>

      {activities.length > 0 && (
        <ButtonLink
          {...activitiesLinkProps}
          variant="outline"
          scheme="primary"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver todas as atividades
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default RecentProjectActivitySectionCard;
