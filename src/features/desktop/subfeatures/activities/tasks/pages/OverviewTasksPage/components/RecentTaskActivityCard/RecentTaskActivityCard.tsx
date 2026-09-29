import React from "react";
import { LuClock4, LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type {
  EventActivity,
  EventActivityKind,
} from "@/features/activities/types/activity.types";
import styles from "./RecentTaskActivityCard.module.scss";
import BaseList from "@/shared/components/display/list/BaseList";
import ActivityEntityItem from "@/features/activities/components/ActivityEntityItem";
import { TASK_ACTIVITY_KIND_CONFIG } from "@/features/activities/constants/taskActivityKind.config";

type TaskActivityKind = Extract<
  EventActivityKind,
  | "task-created"
  | "task-completed"
  | "task-updated"
  | "task-blocked"
  | "task-deleted"
>;

interface RecentTaskActivityCardProps {
  activities: (EventActivity & { kind: TaskActivityKind })[];
  onViewAll?: () => void;
  initialLoading?: boolean;
}

const RecentTaskActivityCard: React.FC<RecentTaskActivityCardProps> = ({
  activities,
  initialLoading = false,
}) => {
  return (
    <PageSectionCard
      title="Atividades recentes"
      icon={LuClock4}
      contentClassName={styles.content}
    >
      <BaseList
        items={activities}
        renderItem={(activity) => (
          <ActivityEntityItem
            activity={activity}
            kindConfig={TASK_ACTIVITY_KIND_CONFIG}
          />
        )}
        isEmpty={activities.length === 0}
        initialLoading={initialLoading}
        emptyComponent={
          <p className={styles.emptyText}>
            Nenhuma atividade recente sobre suas tarefas.
          </p>
        }
        gap={12}
        cardClassName={styles.listItemWrapper}
      />

      {activities.length > 0 && (
        <ButtonLink
          href="#"
          variant="outline"
          scheme="primary"
          size="sm"
          rightIcon={LuArrowRight}
        >
          Ver tudo
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default RecentTaskActivityCard;
