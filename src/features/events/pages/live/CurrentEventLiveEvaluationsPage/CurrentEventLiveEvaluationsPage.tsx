import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./CurrentEventLiveEvaluationsPage.module.scss";
import LiveEventHeader from "@/features/events/components/LiveEventHeader";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import CurrentSessionEvaluationBanner from "./components/CurrentSessionEvaluationBanner";
import EventLiveEvaluationControls from "./components/EventLiveEvaluationControls";
import EvaluationsBoard from "./components/EvaluationsBoard";
import EvaluationsSummaryCard from "./components/EvaluationsSummaryCard";
import EventSessionsSummaryCard from "./components/EventSessionsSummaryCard";
import LiveRecentActivityCard from "../CurrentEventLiveGeneralPage/components/LiveRecentActivityCard/LiveRecentActivityCard";
import { useLiveEvaluationControls } from "./hooks/useLiveEvaluationControls";
import { useBoardExpansion } from "./hooks/useBoardExpansion";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import {
  useLiveCurrentSession,
  useLiveEvaluations,
  useLiveEventActivities,
  useLiveEventEvaluationGroups,
} from "@/features/events/hooks/live";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { computeLiveSessionOverview } from "@/features/events/helpers/live/computeLiveSessionOverview";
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
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";

const CurrentEventLiveEvaluationsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { user } = useUser();
  // Banner, resumo e sessões da lateral olham o evento INTEIRO (sem busca/filtro/paginação) — não podem encolher
  // enquanto o usuário filtra a lista. A lista em si (EvaluationsBoard) tem a sua própria consulta, paginada.
  const { groups, dashboard, isLoading } = useLiveEventEvaluationGroups(event?.id);
  const { nextOccurrence, isLoading: isSessionLoading } = useLiveCurrentSession(event?.id);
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
  const { projectId, evaluationId } = controls;
  const focused = !!projectId || !!evaluationId;
  const { setAll: resetExpansion } = expansion;
  useEffect(() => {
    if (projectId || evaluationId) resetExpansion(null);
  }, [projectId, evaluationId, resetExpansion]);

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

  // O nome vem da própria lista filtrada (só tem esse projeto); até carregar, rótulo genérico.
  const filteredProjectName = board.groups[0]?.projects[0]?.projectName;
  const urlFilters = [
    ...(projectId
      ? [{ label: `Projeto: ${filteredProjectName ?? "filtrado"}`, onClear: () => controls.clearUrlFilter("projectId") }]
      : []),
    ...(evaluationId
      ? [{ label: filteredProjectName ? `Avaliação de ${filteredProjectName}` : "Avaliação específica", onClear: () => controls.clearUrlFilter("evaluationId") }]
      : []),
  ];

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
                  evaluators={evaluators}
                  isLoading={false}
                />
              ))
            ) : (
              <CurrentSessionEvaluationBanner
                session={null}
                nextOccurrence={nextOccurrence}
                evaluators={[]}
                isLoading={isSessionLoading}
              />
            )}

            <div ref={listRef} className={styles.listSection}>
              <EventLiveEvaluationControls
                searchControls={controls.searchControls}
                statusFilterControls={controls.statusFilterControls}
                disciplineFilterControls={controls.disciplineFilterControls}
                sessionFilterControls={controls.sessionFilterControls}
                facets={board.facets}
                urlFilters={urlFilters}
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
                isFilterActive={controls.isFilterActive}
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
