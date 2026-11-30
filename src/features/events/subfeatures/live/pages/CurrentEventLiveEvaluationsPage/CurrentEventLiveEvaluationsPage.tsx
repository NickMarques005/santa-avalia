import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./CurrentEventLiveEvaluationsPage.module.scss";
import LiveEventHeader from "@/features/events/subfeatures/live/components/LiveEventHeader";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import CurrentSessionEvaluationBanner from "./components/CurrentSessionEvaluationBanner";
import MyLiveEvaluationsBanner from "@/features/events/subfeatures/live/components/MyLiveEvaluationsBanner";
import EventLiveEvaluationControls from "./components/EventLiveEvaluationControls";
import EvaluationsBoard from "./components/EvaluationsBoard";
import EvaluationsSummaryCard from "./components/EvaluationsSummaryCard";
import EventSessionsSummaryCard from "./components/EventSessionsSummaryCard";
import LiveRecentActivityCard from "../CurrentEventLiveGeneralPage/components/LiveRecentActivityCard/LiveRecentActivityCard";
import { useLiveEvaluationControls } from "./hooks/useLiveEvaluationControls";
import { useBoardExpansion } from "./hooks/useBoardExpansion";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import {
  useLiveCurrentSession,
  useLiveEvaluations,
  useLiveEventActivities,
  useLiveEventEvaluationGroups,
} from "@/features/events/subfeatures/live/hooks";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { computeLiveSessionOverview } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import { resolveLiveUrlTargets, type ResolvedLiveUrlTargets } from "@/features/events/subfeatures/live/helpers/liveUrlTargets";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { TbClipboardCheck } from "react-icons/tb";
import { LuLink } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import ExternalEvaluatorsSection from "@/features/external-evaluation/components/ExternalEvaluatorsSection";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { useGetOpenAssignments } from "@/features/evaluations/services/useGetOpenAssignments.api";
import type { FormAssignedEvaluator } from "@/shared/types/form/form-assigned-evaluator.types";

// Lista vazia: com sessão/projeto na URL o texto fala deles pelo nome (e de "suas" avaliações para quem não gerencia —
// o backend só devolve as próprias); senão, o genérico.
function describeEmptyEvaluations(
  urlTargets: ResolvedLiveUrlTargets,
  hasOtherFilters: boolean,
  canViewAll: boolean,
  isFilterActive: boolean,
) {
  const { hasSessions, hasProjects, missingSessions, missingProjects, sessionList, projectList, isPluralSessions, isPluralProjects } = urlTargets;
  const sessions = `${isPluralSessions ? "sessões" : "sessão"} ${sessionList}`;
  const yours = canViewAll ? "" : " para você";
  const othersSuffix = " corresponde à busca ou aos outros filtros.";

  if (missingProjects)
    return {
      title: isPluralProjects ? "Projetos não encontrados" : "Projeto não encontrado",
      description: "O projeto do link não participa mais deste evento — pode ter sido removido ou despublicado.",
    };
  if (missingSessions)
    return {
      title: isPluralSessions ? "Sessões não encontradas" : "Sessão não encontrada",
      description: "A sessão do link não existe mais neste evento.",
    };
  if (hasSessions && hasProjects)
    return {
      title: "Nenhuma avaliação nesse recorte",
      description: hasOtherFilters
        ? `Nenhuma avaliação de ${projectList} ${isPluralSessions ? "nas" : "na"} ${sessions}${othersSuffix}`
        : `${projectList} não ${isPluralProjects ? "têm" : "tem"} avaliações${yours} ${isPluralSessions ? "nas" : "na"} ${sessions}.`,
    };
  if (hasSessions)
    return {
      title: isPluralSessions ? "Nenhuma avaliação nestas sessões" : "Nenhuma avaliação nesta sessão",
      description: hasOtherFilters
        ? `Nenhuma avaliação ${isPluralSessions ? "das" : "da"} ${sessions}${othersSuffix}`
        : canViewAll
          ? `Ainda não há vínculos de avaliação ${isPluralSessions ? "nas" : "na"} ${sessions}.`
          : `Você não tem avaliações ${isPluralSessions ? "nas" : "na"} ${sessions}.`,
    };
  if (hasProjects)
    return {
      title: isPluralProjects ? "Nenhuma avaliação destes projetos" : "Nenhuma avaliação deste projeto",
      description: hasOtherFilters
        ? `Nenhuma avaliação de ${projectList}${othersSuffix}`
        : canViewAll
          ? `${projectList} ainda não ${isPluralProjects ? "têm" : "tem"} vínculos de avaliação.`
          : `Você não avalia ${projectList}.`,
    };
  return {
    title: "Nenhuma avaliação encontrada",
    description: isFilterActive
      ? "Nenhuma avaliação corresponde à busca ou aos filtros aplicados."
      : "Quando houver vínculos de avaliação no evento, eles aparecem aqui.",
  };
}

const CurrentEventLiveEvaluationsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { user } = useUser();
  // Banner, resumo e sessões da lateral olham o evento INTEIRO (sem busca/filtro/paginação) — não podem encolher
  // enquanto o usuário filtra a lista. A lista em si (EvaluationsBoard) tem a sua própria consulta, paginada.
  const { groups, dashboard, isLoading } = useLiveEventEvaluationGroups(event?.id);
  const { nextOccurrence, freeSession, isLoading: isSessionLoading } = useLiveCurrentSession(event?.id);
  const { activities, isLoading: isActivitiesLoading } = useLiveEventActivities(event?.id, {
    scope: "evaluation",
    limit: 5,
  });

  // Quem avalia tem um espaço próprio (Minhas avaliações): as designadas por sessão + os projetos abertos para pegar.
  // A contagem de abertos (mesma query da seção de lá, cache compartilhado) chama atenção para o que só existe lá.
  const canGrade = !!event?.permissions.canGrade;
  const { projects: openProjects } = useGetOpenAssignments(event?.id, canGrade);

  // Convite por link (avaliador externo): mesmo gate do backend (canManageEvaluations). O live só existe com o evento
  // em andamento, então o painel nunca abre travado.
  const canInvite = !!event?.permissions.canManageEvaluations;
  const [isInviteOpen, setInviteOpen] = useState(false);
  const { isMobileLargeDown } = useResponsive();

  const controls = useLiveEvaluationControls();
  const expansion = useBoardExpansion();
  const board = useLiveEvaluations(event?.id, controls.queryParams);

  // ?projectId= mudou: volta aos padrões (com o filtro, sessão e projeto já abrem sozinhos).
  const { projectIds, evaluationId } = controls;
  const projectKey = projectIds.join(",");
  const focused = !!projectKey || !!evaluationId;
  const { setAll: resetExpansion } = expansion;
  useEffect(() => {
    if (projectKey || evaluationId) resetExpansion(null);
  }, [projectKey, evaluationId, resetExpansion]);

  // Sessões podem se sobrepor: um banner por sessão em andamento. Avaliadores
  // designados a QUALQUER vínculo da sessão, sem repetir — alimenta o AvatarGroup
  // (LiveSessionOverview não carrega identidade de avaliador, só progresso agregado).
  const activeSessions = useMemo(
    () =>
      groups
        .filter((g) => g.temporalState === "active")
        .map((group) => {
          const byId = new Map<string, FormAssignedEvaluator>();
          group.projects.forEach((project) =>
            project.formAssignments.forEach((fa) =>
              fa.evaluators.forEach((row) => byId.set(row.evaluator.userId, row.evaluator)),
            ),
          );
          return {
            session: computeLiveSessionOverview(group),
            evaluators: [...byId.values()],
          };
        }),
    [groups],
  );

  const urlTargets = resolveLiveUrlTargets({
    sessionIds: controls.sessionIds,
    projectIds,
    targets: board.targets,
    isResolving: board.isLoading || board.isRefreshing,
  });
  // Avaliação única (link de atividade): o nome do projeto vem da própria lista, que só tem ela.
  const evaluationProjectName = board.groups[0]?.projects[0]?.projectName;
  const evaluationPill = evaluationId
    ? {
        id: "evaluation",
        label: evaluationProjectName ? `Avaliação de ${evaluationProjectName}` : "Avaliação específica",
        icon: <TbClipboardCheck size={14} />,
        onCancel: controls.clearEvaluationId,
      }
    : undefined;
  const empty = describeEmptyEvaluations(urlTargets, controls.hasOtherFilters, board.canViewAll, controls.isFilterActive);

  // Alerta de atenção do resumo = avaliações atrasadas do evento inteiro: zera os outros filtros (a lista precisa bater
  // com o número do alerta), aplica "Atrasadas" e leva o usuário até a lista.
  const listRef = useRef<HTMLDivElement>(null);
  const handleAttentionClick = () => {
    controls.resetFilters();
    controls.statusFilterControls.onChange("overdue");
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!event) return null;

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Avaliações"
        description={
          board.canViewAll
            ? "Acompanhe o progresso de todas as avaliações do evento"
            : "Acompanhe o progresso das suas avaliações no evento"
        }
      >
        {canInvite && (
          <Button
            variant="outline"
            scheme="primary"
            size={isMobileLargeDown ? "sm" : "md"}
            leftIcon={LuLink}
            onClick={() => setInviteOpen(true)}
          >
            {isMobileLargeDown ? "Convidar" : "Convidar por link"}
          </Button>
        )}
        {canGrade && (
          <ButtonLink
            to={buildCurrentEventLivePath("EVALUATIONS_MINE", event.id)}
            variant="filled"
            scheme="primary"
            size={isMobileLargeDown ? "sm" : "md"}
            leftIcon={TbClipboardCheck}
          >
            {isMobileLargeDown ? "Minhas" : "Minhas avaliações"}
            {openProjects.length > 0 && (
              <span
                className={styles.openCount}
                title={`${openProjects.length} projeto(s) aberto(s) que você pode começar a avaliar`}
              >
                {isMobileLargeDown
                  ? openProjects.length
                  : `${openProjects.length} ${openProjects.length === 1 ? "disponível" : "disponíveis"}`}
              </span>
            )}
          </ButtonLink>
        )}
      </LiveEventHeader>

      <SectionGrid className={styles.contentRow} fullHeight={false} gap="md">
        <SectionGridItem>
          <div className={styles.mainColumn}>
            {activeSessions.length > 0 ? (
              activeSessions.map(({ session, evaluators }) => (
                <CurrentSessionEvaluationBanner
                  key={session.occurrence.id}
                  session={session}
                  nextOccurrence={nextOccurrence}
                  freeSession={freeSession}
                  evaluators={evaluators}
                  isLoading={false}
                />
              ))
            ) : (
              <CurrentSessionEvaluationBanner
                session={null}
                nextOccurrence={nextOccurrence}
                freeSession={null}
                evaluators={[]}
                isLoading={isSessionLoading}
              />
            )}

            {canGrade && <MyLiveEvaluationsBanner eventId={event.id} showMyEvaluationsLink />}

            <div ref={listRef} className={styles.listSection}>
              <EventLiveEvaluationControls
                searchControls={controls.searchControls}
                statusFilterControls={controls.statusFilterControls}
                disciplineFilterControls={controls.disciplineFilterControls}
                sessionFilterControls={controls.sessionSheetControls}
                targetPills={urlTargets.buildPills(controls.removeTarget)}
                evaluationPill={evaluationPill}
                facets={board.facets}
                isFilterActive={controls.isFilterActive}
                onClearFilters={controls.resetFilters}
                allExpanded={expansion.allExpanded}
                onToggleExpandAll={() => expansion.setAll(!expansion.allExpanded)}
              />

              <EvaluationsBoard
                groups={board.groups}
                sectionCounts={board.sectionCounts}
                canGrade={!!event.permissions.canGrade}
                currentUserId={user?.id}
                focused={focused}
                expansion={expansion}
                isLoading={board.isLoading}
                isRefreshing={board.isRefreshing}
                isLoadingMore={board.isLoadingMore}
                hasMore={board.hasMore}
                onLoadMore={board.loadMore}
                empty={empty}
              />
            </div>
          </div>
        </SectionGridItem>

        <SectionGridItem>
          <SectionSidebar>
            <EvaluationsSummaryCard
              dashboard={dashboard}
              isLoading={isLoading}
              onAttentionClick={handleAttentionClick}
            />
            <LiveRecentActivityCard
              activities={activities}
              isLoading={isActivitiesLoading}
            />
            <EventSessionsSummaryCard
              eventId={event.id}
              groups={groups}
              isLoading={isLoading}
            />
          </SectionSidebar>
        </SectionGridItem>
      </SectionGrid>

      {canInvite && (
        <BaseFloatingPanel isOpen={isInviteOpen} onClose={() => setInviteOpen(false)} height="100%" size="md">
          <FloatingPanelHeader
            title="Convidar por link"
            subtitle="Avaliadores externos avaliam projetos escolhidos por um link, sem precisar de conta."
            icon={LuLink}
            onClose={() => setInviteOpen(false)}
          />
          <FloatingPanelContent>
            <ExternalEvaluatorsSection scope={{ kind: "event", eventId: event.id }} />
          </FloatingPanelContent>
        </BaseFloatingPanel>
      )}
    </div>
  );
};

export default CurrentEventLiveEvaluationsPage;
