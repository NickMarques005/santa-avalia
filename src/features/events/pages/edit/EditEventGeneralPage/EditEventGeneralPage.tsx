import React from "react";
import clsx from "clsx";
import pageStyles from "../EditEventPages.module.scss";
import styles from "./EditEventGeneralPage.module.scss";

import { mockEditEventActivities } from "@/shared/mocks/editEventActivitiesMockData";
import {
  mockEventTaskStatuses,
  mockEventTimeline,
  mockPendingTasks,
  mockProjectDistribution,
} from "@/shared/mocks/editEventMockData";
import { EVENT_SETUP_TASKS } from "@/features/events/constants/eventMainTasks.constants";

import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { countUnreadEventActivities } from "@/features/activities/helpers/activityLastSeen.helpers";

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
  const { currentEvent } = useCurrentEvent();
  const { user } = useUser();
  const { isLaptopDown } = useResponsive();

  const { lastSeen } = useActivityLastSeen({
    userId: user?.id ?? "",
    eventId: currentEvent?.event.id ?? "",
  });

  if (!currentEvent) return null;

  const currentEventData = currentEvent.event;

  const handleViewAllTasks = () => {
    console.log("Navegando para a página de tarefas...");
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

  const pendingTasksCount = mockPendingTasks.filter(
    (t) => t.status !== "done" && t.status !== "cancelled",
  ).length;

  const unreadActivitiesCount = countUnreadEventActivities(
    mockEditEventActivities,
    lastSeen,
  );

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <HeaderEventBanner event={currentEventData} />

      <EventResourceGridSection eventSlug={currentEventData.slug ?? ""} />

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
              activities={mockEditEventActivities}
              activityLastSeen={lastSeen}
              eventName={currentEventData.name}
              eventSlug={currentEventData.slug}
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
              tasks={mockPendingTasks}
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
