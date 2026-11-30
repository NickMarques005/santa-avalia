import React, { useMemo } from "react";
import { LuListChecks } from "react-icons/lu";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useLiveEventEvaluationGroups } from "@/features/events/subfeatures/live/hooks";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { countMyLiveEvaluations, describeMyLiveEvaluations } from "./myLiveEvaluations.helper";

interface MyLiveEvaluationsBannerProps {
  eventId: string;
  // Na aba Avaliações do evento: atalho para "Minhas Avaliações".
  showMyEvaluationsLink?: boolean;
  className?: string;
}

// Situação das MINHAS avaliações no evento em andamento (tudo concluído, faltam X, atrasadas, só agendadas).
// Mesma consulta de "Minhas Avaliações" (cache compartilhado). Sem avaliação minha, não aparece.
const MyLiveEvaluationsBanner: React.FC<MyLiveEvaluationsBannerProps> = ({ eventId, showMyEvaluationsLink = false, className }) => {
  const { user } = useUser();
  const { groups, unassignedGroup, isLoading } = useLiveEventEvaluationGroups(eventId, { evaluatorId: user?.id });

  const state = useMemo(() => {
    if (!user?.id) return null;
    const all = unassignedGroup ? [unassignedGroup, ...groups] : groups;
    return describeMyLiveEvaluations(countMyLiveEvaluations(all, user.id));
  }, [groups, unassignedGroup, user?.id]);

  if (isLoading || !state) return null;

  return (
    <AlertMessage
      variant={state.variant}
      icon={state.icon}
      title={state.title}
      description={state.description}
      compact
      dismissible={false}
      className={className}
      actions={
        showMyEvaluationsLink ? (
          <ButtonLink
            to={buildCurrentEventLivePath("EVALUATIONS_MINE", eventId)}
            variant="outline"
            scheme="neutral"
            size="xs"
            leftIcon={LuListChecks}
          >
            Minhas avaliações
          </ButtonLink>
        ) : undefined
      }
    />
  );
};

export default MyLiveEvaluationsBanner;
