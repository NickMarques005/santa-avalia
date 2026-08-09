import clsx from "clsx";
import { LuChevronDown } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { EventPhaseSummary } from "@/features/events/helpers/eventMainTask.helpers";
import EventMainTaskCard from "./components/EventMainTaskCard";
import styles from "./EventMainTasksSection.module.scss";
import { useEventMainTasksVisibility } from "../../hooks/useEventMainTasksVisibility";

interface EventMainTasksSectionProps {
  phases: EventPhaseSummary[];
}

const EventMainTasksSection = ({ phases }: EventMainTasksSectionProps) => {
  const { tasksVisible, toggle } = useEventMainTasksVisibility();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button
          variant="outline"
          scheme="neutral"
          size="sm"
          radius="pill"
          rightIcon={LuChevronDown}
          onClick={toggle}
          aria-expanded={tasksVisible}
          className={clsx(
            styles.toggleAllBtn,
            tasksVisible && styles.toggleAllBtnOpen,
          )}
        >
          {tasksVisible ? "Ocultar tarefas das fases" : "Ver tarefas das fases"}
        </Button>
      </div>

      <div className={styles.grid}>
        {phases.map((summary, index) => (
          <EventMainTaskCard
            key={summary.phase}
            summary={summary}
            index={index}
            tasksVisible={tasksVisible}
          />
        ))}
      </div>
    </div>
  );
};

export default EventMainTasksSection;
