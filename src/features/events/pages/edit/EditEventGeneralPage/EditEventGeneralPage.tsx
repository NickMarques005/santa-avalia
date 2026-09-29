import React from "react";
import clsx from "clsx";
import pageStyles from "../EditEventPages.module.scss";
import styles from "./EditEventGeneralPage.module.scss";

import {
  mockEventTaskStatuses,
  mockEventTimeline,
  mockProjectDistribution,
} from "@/shared/mocks/editEventMockData";
import { EVENT_SETUP_TASKS } from "@/features/events/constants/eventMainTasks.constants";

import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { useGetEventActivityStats } from "@/features/activities/services/useGetEventActivityStats.api";
import { useGetEventTasks } from "@/features/tasks/services/useGetEventTasks.api";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";

import HeaderEventBanner from "./components/HeaderEventBanner";
import EventResourceGridSection from "./components/EventResourceGridSection";
import OperationalSummarySection from "./components/OperationalSummarySection";
import LastActivitySection from "./components/LastActivtySection";
import ProjectDistributionSection from "./components/ProjectDistributionSection";
import EventTimelineSection from "./components/EventTimelineSection";
import EventProgressSection from "./components/EventProgressSection";
import EventTasksSection from "./components/EventTasksSection";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const PHASES = [1, 2, 3, 4] as const;

const EditEventGeneralPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const { isLaptopDown } = useResponsive();
  const { navigateToEventEditSub } = useEventNavigation();

  const eventId = currentEvent?.event.id ?? "";

  const { lastSeen } = useActivityLastSeen({ scope: "event", eventId });
  const recentActivitiesQuery = useGetEventActivities({ eventId, limit: 5 });
  const { data: activityStats } = useGetEventActivityStats(eventId);

  // Sem breakdown "pendente" server-side (status só filtra 1 valor exato por
  // vez) — busca um lote (sem filtro de status, ordenado por prazo) e filtra
  // done/cancelled no cliente. Suficiente pro volume normal de tasks de um
  // evento; ver mesma ressalva em useMyTaskBehavior/useEventTaskBehavior.
  const eventTasksQuery = useGetEventTasks({
    eventId: currentEvent?.event.id ?? null,
    limit: 100,
    sort: "dueSoon",
  });

  if (!currentEvent) return null;

  const currentEventData = currentEvent.event;

  const pendingTasks = (eventTasksQuery.data?.data ?? []).filter(
    (t) => t.status !== "done" && t.status !== "cancelled",
  );

  const handleViewAllTasks = () => {
    navigateToEventEditSub(currentEventData.id, "TASKS");
  };

  const handleViewAllActivities = () => {
    console.log("Navegando para a página de atividades...");
  };

  const handleActivityClick = (activity: unknown) => {
    console.log("Clicou na atividade:", activity);
  };

  // Fase = concluída quando TODAS as suas tasks estão done → 2/4 = 50%
  const completedPhases = PHASES.filter((phase) =>
    EVENT_SETUP_TASKS.filter((t) => t.phase === phase).every(
      (t) => !!mockEventTaskStatuses[t.key],
    ),
  ).length;

  const totalPhases = PHASES.length;
  const eventProgress = Math.round((completedPhases / totalPhases) * 100);

  const pendingTasksCount = pendingTasks.length;

  const unreadActivitiesCount = activityStats?.unread ?? 0;
  const recentActivities = recentActivitiesQuery.data?.data ?? [];

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <HeaderEventBanner event={currentEventData} />

      <EventResourceGridSection eventId={currentEventData.id ?? ""} />

      {isLaptopDown && <EventTimelineSection steps={mockEventTimeline} />}
      {isLaptopDown && (
        <OperationalSummarySection
          event={currentEventData}
          pendingTasksCount={pendingTasksCount}
          unreadActivitiesCount={unreadActivitiesCount}
          progress={eventProgress}
          completedTaskCount={completedPhases}
          totalTaskCount={totalPhases}
        />
      )}

      {/* Grid principal — colunas controladas por CSS (não inline style) para
          permitir override responsivo sem !important */}
      <SectionGrid gap="sm" className={styles.mainGrid}>
        {/* Coluna esquerda */}
        <SectionGrid columns="1fr" gap="sm" fullHeight>
          {!isLaptopDown && (
            <SectionGridItem>
              <OperationalSummarySection
                event={currentEventData}
                pendingTasksCount={pendingTasksCount}
                unreadActivitiesCount={unreadActivitiesCount}
                progress={eventProgress}
                completedTaskCount={completedPhases}
                totalTaskCount={totalPhases}
              />
            </SectionGridItem>
          )}

          <SectionGridItem>
            <LastActivitySection
              activities={recentActivities}
              activityLastSeen={lastSeen}
              eventName={currentEventData.name}
              eventId={currentEventData.id}
              onViewAllActivities={handleViewAllActivities}
              onActivityClick={handleActivityClick}
              showEventName={false}
              maxItems={5}
            />
          </SectionGridItem>

          <SectionGridItem>
            <ProjectDistributionSection data={mockProjectDistribution} />
          </SectionGridItem>
        </SectionGrid>

        {/* Coluna direita — responsiva 1→2→1 colunas via .rightColumn */}
        <SectionGrid gap="sm" className={styles.rightColumn}>
          {!isLaptopDown && (
            <SectionGridItem>
              <EventTimelineSection steps={mockEventTimeline} />
            </SectionGridItem>
          )}
          <SectionGridItem>
            <EventProgressSection taskStatuses={mockEventTaskStatuses} />
          </SectionGridItem>

          <SectionGridItem>
            <EventTasksSection
              tasks={pendingTasks}
              totalTasksCount={pendingTasksCount}
              onViewAllTasks={handleViewAllTasks}
              maxItems={4}
            />
          </SectionGridItem>
        </SectionGrid>
      </SectionGrid>
    </div>
  );
};

export default EditEventGeneralPage;
