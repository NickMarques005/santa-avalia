import React from "react";
import { LuListChecks } from "react-icons/lu";
import styles from "./PreparationChecklistSection.module.scss";
import { PreparationChecklistSectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ChecklistPhaseCard from "./components/ChecklistPhaseCard";
import ChecklistSkeleton from "./components/ChecklistSkeleton";
import SectionAsyncBody from "../SectionAsyncBody";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";

// "Checklist de Preparação": as 4 fases do evento (Preparação → Conclusão) como
// cards de 2×2 que preenchem a altura do card. Cada fase leva pra aba Tarefas.
const PreparationChecklistSection: React.FC<PreparationChecklistSectionProps> = ({
  eventId,
  phases,
  loadState,
}) => {
  const tasksPath = CompleteCurrentEventEditPaths.TASKS.replace(":id", eventId);

  return (
    <PageSectionCard
      title="Checklist de Preparação"
      icon={LuListChecks}
      iconSize={22}
      showIconWrapper={false}
      hasDivider={false}
      className={styles.section}
    >
      <div className={styles.body}>
        <SectionAsyncBody state={loadState} skeleton={<ChecklistSkeleton />}>
          <div className={styles.grid}>
            {phases.map((phase) => (
              <ChecklistPhaseCard key={phase.phase} summary={phase} to={tasksPath} />
            ))}
          </div>
        </SectionAsyncBody>
      </div>
    </PageSectionCard>
  );
};

export default PreparationChecklistSection;
