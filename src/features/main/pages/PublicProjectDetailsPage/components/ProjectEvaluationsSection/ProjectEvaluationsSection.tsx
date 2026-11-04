import React from "react";
import styles from "./ProjectEvaluationsSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import type { PublicProjectEvaluation } from "@/features/projects/types/project.public.types";
import ProjectEvaluationCard from "@/features/evaluations/components/_cards/ProjectEvaluationCard";
import { LuClipboardList } from "react-icons/lu";
interface ProjectEvaluationsSectionProps {
  evaluations: PublicProjectEvaluation[];
  /** Escala das notas (a do `avgGrade` do projeto). */
  maxScore?: number | null;
}
const ProjectEvaluationsSection: React.FC<ProjectEvaluationsSectionProps> = ({
  evaluations,
  maxScore,
}) => {
  const hasEvaluations = evaluations && evaluations.length > 0;
  const completedCount =
    evaluations?.filter((e) => e.status === "completed").length ?? 0;
  return (
    <MidSection
      title="Avaliações"
      rightContent={
        hasEvaluations ? (
          <span className={styles.countBadge}>
            {completedCount > 0
              ? `${completedCount} de ${evaluations.length} avaliada${completedCount !== 1 ? "s" : ""}`
              : `${evaluations.length} avaliador${evaluations.length !== 1 ? "es" : ""}`}
          </span>
        ) : undefined
      }
    >
      <div className={styles.body}>
        {!hasEvaluations ? (
          <div className={styles.emptyState}>
            <LuClipboardList size={32} color="#d1d5db" />
            <span>Nenhuma avaliação registrada para este projeto.</span>
          </div>
        ) : (
          <div className={styles.list}>
            {evaluations.map((ev) => (
              <ProjectEvaluationCard key={ev.id} evaluation={ev} maxScore={maxScore} />
            ))}
          </div>
        )}
      </div>
    </MidSection>
  );
};
export default ProjectEvaluationsSection;
