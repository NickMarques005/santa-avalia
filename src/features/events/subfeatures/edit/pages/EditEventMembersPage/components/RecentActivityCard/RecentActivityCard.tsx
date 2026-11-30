import React from "react";
import styles from "./RecentActivityCard.module.scss";
import { LuArrowRight, LuActivity } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import DefaultEventActivityCard from "@/features/events/subfeatures/edit/pages/EditEventMembersPage/components/DefaultEventActivityCard";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { isEventActivityUnread } from "@/features/activities/helpers/activityLastSeen.helpers";
import { buildActivitiesLinkProps } from "@/features/events/helpers/buildActivitiesLinkProps.helper";

interface RecentActivityCardProps {
  eventId: string;
}

const RecentActivityCard: React.FC<RecentActivityCardProps> = ({ eventId }) => {
  const { data } = useGetEventActivities({ eventId, scope: "manage-user", limit: 5 });
  const { lastSeen } = useActivityLastSeen({ scope: "event", eventId });
  const activities = data?.data ?? [];
  const activitiesLinkProps = buildActivitiesLinkProps(eventId);

  return (
    <PageSectionCard title="Atividade recente">
      <div className={styles.feed}>
        {activities.length === 0 ? (
          <EmptyStateFallback
            size="compact"
            icon={<LuActivity aria-hidden="true" />}
            title="Sem atividade"
            description="Nenhuma atividade de membros registrada ainda."
          />
        ) : (
          activities.map((activity) => (
            <DefaultEventActivityCard
              key={activity.id}
              activity={activity}
              isUnread={isEventActivityUnread(activity, lastSeen)}
              compact
            />
          ))
        )}
      </div>

      {activities.length > 0 && (
        <ButtonLink
          {...activitiesLinkProps}
          variant="outline"
          scheme="primary"
          size="md"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver toda a atividade
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default RecentActivityCard;
