import React, { useMemo } from "react";
import { LuRoute } from "react-icons/lu";
import styles from "./EventJourneySection.module.scss";
import { EventJourneySectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import JourneyProgress from "./components/JourneyProgress";
import JourneyTimeline from "./components/JourneyTimeline";
import { buildJourneySteps } from "./helpers/buildJourneySteps";
import SectionViewAllLink from "../SectionViewAllLink";
import { isEventFinished } from "@/features/events/types/event.structure.types";
import { getEventPostEventPath } from "@/shared/constants/paths/app/event/eventPaths";

const EventJourneySection: React.FC<EventJourneySectionProps> = ({
  event,
  progress,
  completedTasks,
  totalTasks,
  pendingTaskLabels,
  aside,
}) => {
  const steps = useMemo(() => buildJourneySteps(event), [event]);

  return (
    <PageSectionCard
      title="Jornada do Evento"
      icon={LuRoute}
      iconSize={22}
      showIconWrapper={false}
      hasDivider={false}
      className={styles.section}
      headerRight={
        isEventFinished(event.status) && (
          <SectionViewAllLink
            label="Ver pós-evento"
            to={getEventPostEventPath(event.id)}
            ariaLabel="Ver o pós-evento: resultados, ranking e participação"
          />
        )
      }
    >
      <div className={styles.body}>
        <div className={styles.layout}>
          <div className={styles.panel}>
            <JourneyProgress
              progress={progress}
              completedTasks={completedTasks}
              totalTasks={totalTasks}
              pendingTaskLabels={pendingTaskLabels}
              status={event.status}
              updatedAt={event.updatedAt}
            />
            <div className={styles.divider} aria-hidden="true" />
            <JourneyTimeline steps={steps} event={event} />
          </div>

          {aside && <div className={styles.aside}>{aside}</div>}
        </div>
      </div>
    </PageSectionCard>
  );
};

export default EventJourneySection;
