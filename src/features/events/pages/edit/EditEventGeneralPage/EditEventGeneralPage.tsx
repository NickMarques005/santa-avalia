import React from "react";
import pageStyles from "../EditEventPages.module.scss";
import { mockEventTasks } from "@/shared/mocks/eventTasksMockData";
import { mockEditEventActivities } from "@/shared/mocks/editEventActivitiesMockData";
import styles from "./EditEventGeneralPage.module.scss";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import HeaderEventBanner from "./components/HeaderEventBanner";
import EventResourceGridSection from "./components/EventResourceGridSection";
import ContentRow from "./components/ContentRow";
import LastActivitySection from "./components/LastActivtySection";
import EventTasksSection from "./components/EventTasksSection";
import EventProgressSection from "./components/EventProgressSection";

const EditEventGeneralPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();

  if (!currentEvent) {
    return null;
  }

  const handleViewAllTasks = () => {
    console.log("Navegando para a página de tarefas...");
    // Implementar navegação: navigate(`/events/${currentEvent.slug}/tasks`);
  };

  const handleViewAllActivities = () => {
    console.log("Navegando para a página de atividades...");
    // Implementar navegação: navigate(`/events/${currentEvent.slug}/activities`);
  };

  const handleActivityClick = (activity: unknown) => {
    console.log("Clicou na atividade:", activity);
    // Implementar ação ao clicar na atividade
  };

  return (
    <div className={pageStyles.content}>
      <HeaderEventBanner event={currentEvent} />
      <EventResourceGridSection eventSlug={currentEvent.slug || ""} />

      <ContentRow
        gap="0.75rem"
        columns="40% 60%"
        className={styles.progressTasksRow}
      >
        <EventProgressSection tasks={mockEventTasks} />
        <EventTasksSection
          tasks={mockEventTasks}
          onViewAllTasks={handleViewAllTasks}
        />
      </ContentRow>

      <ContentRow gap="0.75rem" columns="1fr" className={styles.activitiesRow}>
        <LastActivitySection
          activities={mockEditEventActivities}
          eventName={currentEvent.name}
          onViewAllActivities={handleViewAllActivities}
          onActivityClick={handleActivityClick}
          showEventName={false}
          maxItems={5}
        />
      </ContentRow>
    </div>
  );
};

export default EditEventGeneralPage;
