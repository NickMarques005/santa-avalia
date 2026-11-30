import React from "react";
import styles from "./CurrentEventLiveSessionsPage.module.scss";
import LiveEventHeader from "@/features/events/subfeatures/live/components/LiveEventHeader";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import LiveSessionsControlBar from "./components/LiveSessionsControlBar/LiveSessionsControlBar";
import LiveSessionsTimeline from "./components/LiveSessionsTimeline/LiveSessionsTimeline";
import LiveUpcomingSessionsRow from "./components/LiveUpcomingSessionsRow/LiveUpcomingSessionsRow";
import LiveSessionsInfoFooter from "./components/LiveSessionsInfoFooter/LiveSessionsInfoFooter";
import { useLiveSessionsPageData } from "./hooks/useLiveSessionsPageData";
import { useLiveEventEvaluationGroups } from "@/features/events/subfeatures/live/hooks";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";

const CurrentEventLiveSessionsPage: React.FC = () => {
  const {
    event,
    now,
    scope,
    setScope,
    hasAssignedSessions,
    days,
    selectedDayIndex,
    setSelectedDayIndex,
    selectedDay,
    range,
    isLoading,
    focusSessionId,
  } = useLiveSessionsPageData();
  const { navigateToEventLiveSub } = useEventNavigation();
  // React Query deduplica, então isso não gera um fetch extra quando as duas
  // abas já foram visitadas na sessão.
  const { unassignedGroup } = useLiveEventEvaluationGroups(event?.id);
  const unassignedEvaluationCount =
    unassignedGroup?.projects.reduce(
      (acc, p) =>
        acc +
        p.formAssignments.reduce((sum, fa) => sum + fa.evaluators.length, 0),
      0,
    ) ?? 0;

  if (!event) return null;

  const showInitialLoading = isLoading && days.length === 0;
  const hasDays = days.length > 0;

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Sessões do Evento"
        description="Acompanhe a linha do tempo das sessões e o progresso de avaliação de cada uma"
      />

      {showInitialLoading ? (
        <div className={styles.loaderWrap}>
          <BaseLoader color="#666" size={24} />
        </div>
      ) : (
        <div className={styles.content}>
          <LiveSessionsControlBar
            scope={scope}
            onScopeChange={setScope}
            showScope={hasAssignedSessions}
            days={days}
            selectedDayIndex={selectedDayIndex}
            onSelectDay={setSelectedDayIndex}
            now={now}
          />

          {!hasDays ? (
            <EmptyStateFallback
              title={
                scope === "mine"
                  ? "Nenhuma sessão atribuída a você"
                  : "Nenhuma sessão cadastrada"
              }
              description={
                scope === "mine"
                  ? 'Você não está designado como avaliador em nenhuma sessão. Troque para "Todas" acima pra ver a agenda completa do evento.'
                  : "Sessões são geradas automaticamente a partir do período do evento configurado pelos organizadores."
              }
              illustrationSrc={
                images.state_images.illustrations.small_calendar_empty
              }
              size="small"
              showCircularBackground
              centered
            />
          ) : (
            <>
              {selectedDay && (
                <LiveSessionsTimeline
                  groups={selectedDay.groups}
                  range={range}
                  now={now}
                  focusSessionId={focusSessionId}
                />
              )}

              {days.length > 1 && (
                <LiveUpcomingSessionsRow
                  key={selectedDayIndex}
                  days={days}
                  selectedDayIndex={selectedDayIndex}
                  onSelectDay={setSelectedDayIndex}
                />
              )}

              <LiveSessionsInfoFooter
                unassignedCount={unassignedEvaluationCount}
                onViewUnassigned={() =>
                  navigateToEventLiveSub(event.id, "EVALUATIONS")
                }
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CurrentEventLiveSessionsPage;
