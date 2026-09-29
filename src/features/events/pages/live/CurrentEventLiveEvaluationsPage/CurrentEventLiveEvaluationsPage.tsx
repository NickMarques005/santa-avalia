import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./CurrentEventLiveEvaluationsPage.module.scss";
import LiveEventHeader from "@/features/events/components/LiveEventHeader";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import CurrentSessionEvaluationBanner from "./components/CurrentSessionEvaluationBanner";
import SessionEvaluationsCard from "./components/SessionEvaluationsCard";
import EvaluationsSummaryCard from "./components/EvaluationsSummaryCard";
import EventSessionsSummaryCard from "./components/EventSessionsSummaryCard";
import LiveRecentActivityCard from "../CurrentEventLiveGeneralPage/components/LiveRecentActivityCard/LiveRecentActivityCard";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import {
  useLiveCurrentSession,
  useLiveEventActivities,
  useLiveEventEvaluationGroups,
} from "@/features/events/hooks/live";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";

const CurrentEventLiveEvaluationsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { user } = useUser();
  const [searchParams] = useSearchParams();
  const focusProjectId = searchParams.get("projectId");

  const { groups, unassignedGroup, dashboard, isLoading } = useLiveEventEvaluationGroups(
    event?.id,
  );
  const {
    currentSession,
    nextOccurrence,
    isLoading: isSessionLoading,
  } = useLiveCurrentSession(event?.id);
  const { activities, isLoading: isActivitiesLoading } = useLiveEventActivities(
    event?.id,
    {
      scope: "evaluation",
      limit: 5,
    },
  );

  const activeGroup = groups.find((g) => g.temporalState === "active") ?? null;

  // Avaliadores designados a QUALQUER vínculo desta sessão, sem repetir —
  // alimenta o AvatarGroup do banner (LiveSessionOverview não carrega
  // identidade de avaliador, só progresso agregado).
  const assignedEvaluators = useMemo<FormAssignedEvaluator[]>(() => {
    if (!activeGroup) return [];
    const byId = new Map<string, FormAssignedEvaluator>();
    activeGroup.projects.forEach((project) =>
      project.formAssignments.forEach((fa) =>
        fa.evaluators.forEach((row) =>
          byId.set(row.evaluator.userId, row.evaluator),
        ),
      ),
    );
    return [...byId.values()];
  }, [activeGroup]);

  if (!event) return null;

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Avaliações"
        description="Acompanhe o progresso das avaliações da sessão em andamento"
      />

      <SectionGrid className={styles.contentRow} fullHeight={false} gap="md">
        <SectionGridItem>
          <div className={styles.mainColumn}>
            <CurrentSessionEvaluationBanner
              session={currentSession}
              nextOccurrence={nextOccurrence}
              evaluators={assignedEvaluators}
              isLoading={isSessionLoading}
            />

            {activeGroup ? (
              <SessionEvaluationsCard
                group={activeGroup}
                canGrade={!!event.permissions.canGrade}
                canManageResources={!!event.permissions.canManageResources}
                currentUserId={user?.id}
                focusProjectId={focusProjectId}
              />
            ) : (
              !isLoading && (
                <EmptyStateFallback
                  title="Nenhuma sessão ao vivo no momento"
                  description="Quando uma sessão estiver em andamento, as avaliações dela aparecem aqui."
                  illustrationSrc={
                    images.state_images.illustrations.small_calendar_empty
                  }
                  size="small"
                  showCircularBackground={true}
                  centered={true}
                />
              )
            )}

            {/* Independe de haver sessão ativa — sessionMode "free" libera
                estes vínculos o evento inteiro, não só quando uma sessão
                real está em andamento (ver useLiveEventEvaluationGroups). */}
            {!!unassignedGroup?.projects.length && (
              <SessionEvaluationsCard
                group={unassignedGroup}
                canGrade={!!event.permissions.canGrade}
                canManageResources={!!event.permissions.canManageResources}
                currentUserId={user?.id}
                focusProjectId={focusProjectId}
              />
            )}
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
