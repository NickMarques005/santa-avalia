import React, { useMemo, useState } from "react";
import styles from "./EventTasksPage.module.scss";
import { mockEventTasks } from "@/shared/mocks/eventTasksMockData";
import { mockMyEvents } from "@/shared/mocks/myEventsMockData";
import { AppTask } from "@/shared/types/features/task/task.types";
import SelectEventForTasksCard from "./components/SelectEventForTasksCard";
import EventTaskList from "./components/EventTaskList";

const EventTasksPage: React.FC = () => {
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);

  const tasks: AppTask[] = mockEventTasks;

  const visible = useMemo(() => {
    if (!selectedEventIds || selectedEventIds.length === 0) return tasks;
    const sel = new Set(selectedEventIds);
    return tasks.filter((t) => t.eventId && sel.has(t.eventId));
  }, [selectedEventIds, tasks]);

  const total = visible.length;
  const done = visible.filter((t) => t.status === "done" || t.completed).length;

  return (
    <div className={styles.view}>
      <SelectEventForTasksCard
        events={mockMyEvents}
        selectedEventIds={selectedEventIds}
        onChangeSelected={setSelectedEventIds}
        totalTasks={total}
        doneTasks={done}
      />

      <div className={styles.listArea}>
        <EventTaskList
          tasks={visible}
          onOpenMenu={(id) => console.log("Abrir menu:", id)}
        />
      </div>
    </div>
  );
};

export default EventTasksPage;
