import React, { useMemo } from "react";
import { LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { EventActivity } from "@/features/activities/types/activity.types";
import styles from "./RecentFormActivitySectionCard.module.scss";
import RecentFormActivityItem from "./components/RecentFormActivityItem";

interface RecentFormActivitySectionCardProps {
  activities: EventActivity[];
}

const MAX_VISIBLE = 4;

const RecentFormActivitySectionCard: React.FC<
  RecentFormActivitySectionCardProps
> = ({ activities }) => {
  const visibleActivities = useMemo(
    () => activities.slice(0, MAX_VISIBLE),
    [activities],
  );

  return (
    <PageSectionCard title="Atividade Recente">
      <div className={styles.list}>
        {visibleActivities.map((activity) => (
          <RecentFormActivityItem key={activity.id} activity={activity} />
        ))}

        {activities.length === 0 && (
          <p className={styles.emptyText}>
            Nenhuma atividade registrada ainda.
          </p>
        )}
      </div>

      {activities.length > 0 && (
        <ButtonLink
          href="#"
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

export default RecentFormActivitySectionCard;
