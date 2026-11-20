import React from "react";
import { LuArrowLeft } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useControlPresentationTimer, useGetPresentation } from "@/features/presentations/services/presentation.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { usePresentationRealtime } from "@/features/presentations/hooks/usePresentationRealtime";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { presentationTimerMinutes, timerStartBlockedReason } from "@/features/presentations/helpers/presentationTimer";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import EvaluationStopwatchBadge from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchBadge";

// Ainda dá para responder; fora disso (enviada, não compareceu, não avaliada) o cronômetro está encerrado.
const OPEN_STATUSES: readonly string[] = ["scheduled", "available", "overdue", "in_progress"];

interface PresentationEvaluationTimerProps {
  bundle: EvaluationDetailBundle;
  compact?: boolean;
}

/**
 * Cabeçalho da tela de avaliar, na APRESENTAÇÃO: o cronômetro DESTA avaliação (no lugar do prazo da sessão do evento).
 * Só o avaliador inicia/pausa; a gestão (que só lê) pode zerar. Assina a room da apresentação — o estado chega ao
 * vivo. Sem "Tempo por projeto", não renderiza.
 */
const PresentationEvaluationTimer: React.FC<PresentationEvaluationTimerProps> = ({ bundle, compact }) => {
  const presentationId = bundle.presentation?.id;
  const { user } = useUser();
  const { data: presentationData } = useGetPresentation(presentationId);
  usePresentationRealtime(presentationId, bundle.evaluation.id);
  const control = useControlPresentationTimer();
  const { error } = useRequestToast();

  const presentation = presentationData?.data;
  const minutes = presentationTimerMinutes(presentation);
  if (!presentation || !minutes) return null;

  const me = presentation.participants?.find((p) => p.user.id === user?.id);
  const canManage = user?.role === "administrador" || presentation.creatorId === user?.id || !!me?.canManage;

  return (
    <EvaluationStopwatchBadge
      onAction={async (action) => {
        try {
          await control.mutateAsync({ presentationId: presentation.id, evaluationId: bundle.evaluation.id, action });
        } catch (e) {
          error(e instanceof Error && e.message ? e.message : "Não foi possível atualizar o cronômetro.");
        }
      }}
      isPending={control.isPending}
      durationUnit="por projeto"
      projectName={bundle.project.name}
      timer={bundle.presentation?.timer}
      durationMinutes={minutes}
      canControl={bundle.viewer.isEvaluator}
      canReset={canManage}
      finished={!OPEN_STATUSES.includes(bundle.evaluation.status)}
      startBlockedReason={timerStartBlockedReason(presentation, bundle.project.id)}
      compact={compact}
      footer={
        <ButtonLink to={presentationPath(presentation.id)} variant="outline" scheme="neutral" size="sm" leftIcon={LuArrowLeft}>
          Voltar à apresentação
        </ButtonLink>
      }
    />
  );
};

export default PresentationEvaluationTimer;
