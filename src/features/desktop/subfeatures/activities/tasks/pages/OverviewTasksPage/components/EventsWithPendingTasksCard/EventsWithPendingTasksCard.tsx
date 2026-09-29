import React from "react";
import { LuCalendarClock, LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import styles from "./EventsWithPendingTasksCard.module.scss";
import { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";
import BaseList from "@/shared/components/display/list/BaseList";
import EventPendingTasksItem from "./components/EventPendingTasksItem";

interface EventsWithPendingTasksCardProps {
  events: EventWithPendingTasks[];
  onEventClick?: (event: EventWithPendingTasks) => void;
  onViewAll?: () => void;
  initialLoading?: boolean;
}

const EventsWithPendingTasksCard: React.FC<EventsWithPendingTasksCardProps> = ({
  events,
  onEventClick,
  initialLoading = false,
}) => {
  return (
    <PageSectionCard
      title="Eventos com pendências"
      icon={LuCalendarClock}
      contentClassName={styles.content}
    >
      <BaseList
        items={events}
        renderItem={(event) => (
          <EventPendingTasksItem event={event} onClick={onEventClick} />
        )}
        isEmpty={events.length === 0}
        initialLoading={initialLoading}
        emptyComponent={
          <p className={styles.emptyText}>
            Nenhum evento com tarefas pendentes no momento.
          </p>
        }
        gap={4}
        cardClassName={styles.listItemWrapper}
      />

      {events.length > 0 && (
        <ButtonLink
          href="#"
          variant="outline"
          scheme="primary"
          size="sm"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver todos os eventos
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default EventsWithPendingTasksCard;
