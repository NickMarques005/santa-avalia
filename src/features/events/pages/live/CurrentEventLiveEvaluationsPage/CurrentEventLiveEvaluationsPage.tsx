import React, { useEffect, useMemo } from "react";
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

  if (!event) return null;

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Avaliações"
        description="Acompanhe o progresso de todas as avaliações do evento"
      />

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

            <EventLiveEvaluationControls
              scopeControls={controls.scopeControls}
              searchControls={controls.searchControls}
              statusFilterControls={controls.statusFilterControls}
              disciplineFilterControls={controls.disciplineFilterControls}
              sessionFilterControls={controls.sessionFilterControls}
              facets={board.facets}
              canViewAll={board.canViewAll}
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
        </SectionGridItem>

        <SectionGridItem>
          <SectionSidebar>
            <EvaluationsSummaryCard
              dashboard={dashboard}
              isLoading={isLoading}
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
    </div>
  );
};

export default CurrentEventLiveEvaluationsPage;
