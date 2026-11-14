import React from "react";
import { LuArrowLeft } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useGetPresentation, useListPresentationProjects } from "@/features/presentations/services/presentation.api";
import { usePresentationRealtime } from "@/features/presentations/hooks/usePresentationRealtime";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { presentationTimerMinutes, timerStartBlockedReason } from "@/features/presentations/helpers/presentationTimer";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import PresentationTimerBadge from "./PresentationTimerBadge";

interface PresentationEvaluationTimerProps {
  bundle: EvaluationDetailBundle;
  compact?: boolean;
}

/**
 * Cabeçalho da tela de avaliar, na APRESENTAÇÃO: o cronômetro do projeto avaliado (no lugar do prazo da sessão do
 * evento). Assina a room da apresentação — cronômetro e vez chegam ao vivo. Sem "Tempo por projeto", não renderiza.
 */
const PresentationEvaluationTimer: React.FC<PresentationEvaluationTimerProps> = ({ bundle, compact }) => {
  const presentationId = bundle.presentation?.id;
  const { user } = useUser();
  const { data: presentationData } = useGetPresentation(presentationId);
  const { data: projectsData } = useListPresentationProjects(presentationId);
  usePresentationRealtime(presentationId, bundle.evaluation.id);

  const presentation = presentationData?.data;
  const minutes = presentationTimerMinutes(presentation);
  const project = projectsData?.data.find((item) => item.id === bundle.project.id);
  if (!presentation || !minutes || !project) return null;

  const me = presentation.participants?.find((p) => p.user.id === user?.id);
  const canManage = user?.role === "administrador" || presentation.creatorId === user?.id || !!me?.canManage;

  return (
    <PresentationTimerBadge
      presentationId={presentation.id}
      project={project}
      durationMinutes={minutes}
      canControl={bundle.viewer.isEvaluator || canManage}
      canReset={canManage}
      startBlockedReason={timerStartBlockedReason(presentation, project.id)}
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
