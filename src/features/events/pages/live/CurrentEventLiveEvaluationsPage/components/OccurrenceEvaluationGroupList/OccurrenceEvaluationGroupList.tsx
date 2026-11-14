import React, { useMemo } from "react";
import styles from "./OccurrenceEvaluationGroupList.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import SessionEvaluationsCard from "../SessionEvaluationsCard";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface OccurrenceEvaluationGroupListProps {
  groups: OccurrenceEvaluationGroup[];
  canGrade: boolean;
  currentUserId?: string;
  hideEnded?: boolean;
}

const OccurrenceEvaluationGroupList: React.FC<OccurrenceEvaluationGroupListProps> = ({
  groups,
  canGrade,
  currentUserId,
  hideEnded = false,
}) => {
  const visibleGroups = useMemo(
    () => (hideEnded ? groups.filter((group) => group.temporalState !== "ended") : groups),
    [groups, hideEnded],
  );

  if (visibleGroups.length === 0) {
    return (
      <EmptyStateFallback
        title="Nenhuma avaliação encontrada"
        description="Não há sessões ou vínculos de avaliação designados a você no momento."
        illustrationSrc={images.state_images.illustrations.small_calendar_empty}
        size="small"
        showCircularBackground
        centered
      />
    );
  }

  return (
    <div className={styles.list}>
      {visibleGroups.map((group) => (
        <SessionEvaluationsCard
          key={group.occurrence.id}
          group={group}
          canGrade={canGrade}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
};

export default OccurrenceEvaluationGroupList;
