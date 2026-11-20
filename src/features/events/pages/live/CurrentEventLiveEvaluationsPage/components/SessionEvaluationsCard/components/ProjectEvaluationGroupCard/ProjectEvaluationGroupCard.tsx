import React from "react";
import { motion } from "framer-motion";
import styles from "./ProjectEvaluationGroupCard.module.scss";
import ProjectGroupCard from "@/features/projects/components/_cards/ProjectGroupCard";
import EvaluationListItem from "../EvaluationListItem";
import type { OccurrenceProjectGroup } from "@/features/events/types/event.live.evaluation.types";

interface ProjectEvaluationGroupCardProps {
  project: OccurrenceProjectGroup;
  canGrade: boolean;
  currentUserId?: string;
  defaultExpanded?: boolean;
  // Estado de abertura guardado pelo pai (lista virtualizada — o card desmonta ao sair da tela).
  onToggle?: (expanded: boolean) => void;
  // Mesmo para a lista de avaliadores de cada vínculo.
  isAssignmentExpanded?: (formAssignmentId: string) => boolean;
  onAssignmentToggle?: (formAssignmentId: string, expanded: boolean) => void;
  // Fim da sessão — base do "Atrasada há X" nas linhas.
  dueAt?: string | null;
}

const ProjectEvaluationGroupCard: React.FC<ProjectEvaluationGroupCardProps> = ({
  project,
  canGrade,
  currentUserId,
  defaultExpanded = false,
  onToggle,
  isAssignmentExpanded,
  onAssignmentToggle,
  dueAt,
}) => {
  // Na aba paginada o projeto pode ter linhas em várias páginas: o total certo vem do servidor.
  const totalEvaluations =
    project.summary?.total ?? project.formAssignments.reduce((acc, fa) => acc + fa.evaluators.length, 0);
  const completedEvaluations =
    project.summary?.completed ??
    project.formAssignments.reduce(
      (acc, fa) => acc + fa.evaluators.filter((row) => row.evaluation?.status === "completed").length,
      0
    );

  return (
    <ProjectGroupCard
      name={project.projectName}
      imageUrl={project.projectImageUrl}
      discipline={project.disciplines?.[0]?.name}
      defaultExpanded={defaultExpanded}
      onToggle={onToggle}
      extraContent={
        <span className={styles.countBadge}>
          {completedEvaluations}/{totalEvaluations} {totalEvaluations === 1 ? "avaliação" : "avaliações"}
        </span>
      }
    >
      {project.formAssignments.map((fa, index) => (
        <motion.div
          key={fa.formAssignment.id}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: index * 0.04, ease: "easeOut" }}
        >
          <EvaluationListItem
            formAssignmentGroup={fa}
            canGrade={canGrade}
            currentUserId={currentUserId}
            flat
            dueAt={dueAt}
            showProgress={(project.formAssignmentCount ?? project.formAssignments.length) > 1}
            defaultExpanded={isAssignmentExpanded?.(fa.formAssignment.id)}
            onExpandedChange={(expanded) => onAssignmentToggle?.(fa.formAssignment.id, expanded)}
          />
        </motion.div>
      ))}
    </ProjectGroupCard>
  );
};

export default ProjectEvaluationGroupCard;
