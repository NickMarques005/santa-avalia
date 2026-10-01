import React, { useMemo } from "react";
import styles from "./OccurrenceEvaluationGroupList.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import SessionEvaluationsCard from "../SessionEvaluationsCard";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface OccurrenceEvaluationGroupListProps {
  groups: OccurrenceEvaluationGroup[];
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  hideEnded?: boolean;
}

// Lista genérica de OccurrenceEvaluationGroup (sessão real ou o bucket
// sintético "sem sessão") — usada por Minhas Avaliações, que precisa
// mostrar VÁRIOS grupos ao mesmo tempo (diferente do hub de Avaliações, que
// só destaca a sessão ativa + o bucket sem sessão). O bucket sem sessão só é
// filtrado por "esconder encerradas" quando o EventPeriod inteiro já
// terminou — o que é o comportamento correto pra ele (ver `isUnassigned` em
// event.live.evaluation.types.ts).
const OccurrenceEvaluationGroupList: React.FC<OccurrenceEvaluationGroupListProps> = ({
  groups,
  canGrade,
  canManageResources,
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
          canManageResources={canManageResources}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
};

export default OccurrenceEvaluationGroupList;
