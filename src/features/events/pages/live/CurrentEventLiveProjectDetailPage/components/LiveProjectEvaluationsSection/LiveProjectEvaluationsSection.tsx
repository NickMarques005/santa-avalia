import React from "react";
import { TbClipboardCheck } from "react-icons/tb";
import styles from "./LiveProjectEvaluationsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import SessionEvaluationGroupCard from "./components/SessionEvaluationGroupCard";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface LiveProjectEvaluationsSectionProps {
  groups: OccurrenceEvaluationGroup[];
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  isLoading?: boolean;
}

const LiveProjectEvaluationsSection: React.FC<LiveProjectEvaluationsSectionProps> = ({
  groups,
  canGrade,
  canManageResources,
  currentUserId,
  isLoading = false,
}) => {
  return (
    <PageSectionCard
      title="Avaliações"
      description="Todos os vínculos de avaliação deste projeto, agrupados por sessão"
      icon={TbClipboardCheck}
      iconSize={18}
      hasDivider={false}
    >
      {isLoading ? (
        <div className={styles.list} aria-busy="true">
          {[0, 1].map((index) => (
            <div key={index} className={styles.skeletonRow} />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <EmptyStateFallback
          title="Nenhuma avaliação vinculada"
          description="Este projeto ainda não tem nenhum vínculo de avaliação designado em nenhuma sessão."
          illustrationSrc={images.state_images.illustrations.small_calendar_empty}
          size="small"
          showCircularBackground
          centered
        />
      ) : (
        <div className={styles.list}>
          {groups.map((group, index) => (
            <SessionEvaluationGroupCard
              key={group.occurrence.id}
              group={group}
              canGrade={canGrade}
              canManageResources={canManageResources}
              currentUserId={currentUserId}
              defaultExpanded={group.temporalState === "active" || index === 0}
            />
          ))}
        </div>
      )}
    </PageSectionCard>
  );
};

export default LiveProjectEvaluationsSection;
