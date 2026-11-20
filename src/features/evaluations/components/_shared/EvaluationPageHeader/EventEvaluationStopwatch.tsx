import React from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import EvaluationStopwatchBadge from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchBadge";
import { useControlEventEvaluationTimer } from "@/features/evaluations/services/useControlEventEvaluationTimer.api";
import {
  eventStopwatchBlockedReason,
  eventStopwatchMinutes,
  isStopwatchFinished,
} from "@/features/evaluations/helpers/evaluationStopwatch.helpers";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

interface EventEvaluationStopwatchProps {
  bundle: EvaluationDetailBundle;
  compact?: boolean;
}

/**
 * Cronômetro da avaliação de EVENTO ("Tempo por avaliação"): o avaliador inicia/pausa/retoma, a gestão zera. Passou do
 * tempo: segue contando o excedente. Enviada (ou evento encerrado/cancelado): encerrado, com o tempo usado.
 */
const EventEvaluationStopwatch: React.FC<EventEvaluationStopwatchProps> = ({ bundle, compact }) => {
  const control = useControlEventEvaluationTimer();
  const { error } = useRequestToast();
  const minutes = eventStopwatchMinutes(bundle);
  if (!minutes || !bundle.event) return null;
  const eventId = bundle.event.id;

  return (
    <EvaluationStopwatchBadge
      projectName={bundle.project.name}
      timer={bundle.evaluation.timer}
      durationMinutes={minutes}
      durationUnit="por avaliação"
      onAction={async (action) => {
        try {
          await control.mutateAsync({ eventId, evaluationId: bundle.evaluation.id, action });
        } catch (e) {
          error(e instanceof Error && e.message ? e.message : "Não foi possível atualizar o cronômetro.");
        }
      }}
      isPending={control.isPending}
      canControl={bundle.viewer.isEvaluator}
      canReset={bundle.viewer.canManage}
      finished={isStopwatchFinished(bundle.evaluation.status)}
      startBlockedReason={eventStopwatchBlockedReason(bundle)}
      compact={compact}
    />
  );
};

export default EventEvaluationStopwatch;
