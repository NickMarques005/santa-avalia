import React from "react";
import { motion } from "framer-motion";
import { TbFlask } from "react-icons/tb";
import styles from "./ProjectEvaluationGroupCard.module.scss";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import EvaluationListItem from "../EvaluationListItem";
import images from "@/shared/utils/ui/images/images";
import type { OccurrenceProjectGroup } from "@/features/events/types/event.live.evaluation.types";

interface ProjectEvaluationGroupCardProps {
  project: OccurrenceProjectGroup;
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  defaultExpanded?: boolean;
}

const ProjectEvaluationGroupCard: React.FC<ProjectEvaluationGroupCardProps> = ({
  project,
  canGrade,
  canManageResources,
  currentUserId,
  defaultExpanded = false,
}) => {
  const totalEvaluations = project.formAssignments.reduce((acc, fa) => acc + fa.evaluators.length, 0);
  const completedEvaluations = project.formAssignments.reduce(
    (acc, fa) => acc + fa.evaluators.filter((row) => row.evaluation?.status === "completed").length,
    0
  );
  const discipline = project.disciplines?.[0];

  return (
    <div className={styles.wrapper}>
      <CustomCollapsibleSection
        defaultExpanded={defaultExpanded}
        className={styles.section}
        titleContent={
          <div className={styles.titleBlock}>
            <span className={styles.thumb}>
              {project.projectImageUrl ? (
                <img src={project.projectImageUrl} alt="" className={styles.thumbImage} />
              ) : (
                // Sem imagem real: usa a ilustração como máscara (mesma técnica do
                // watermark do ProjectCard) pra poder recolorir com CSS no hover em
                // vez de trocar de asset — tinge de vermelho suave junto com .thumb.
                <span
                  className={styles.thumbFallback}
                  style={
                    {
                      "--fallback-image": `url(${images.event_images.illustrations.event_project_folder_illustration})`,
                    } as React.CSSProperties
                  }
                  aria-hidden="true"
                />
              )}
            </span>
            <div className={styles.titleText}>
              <h2 className={styles.projectName}>{project.projectName}</h2>
              {discipline && (
                <span className={styles.disciplineChip}>
                  <TbFlask size={12} />
                  {discipline.name}
                </span>
              )}
            </div>
          </div>
        }
        extraContent={
          <span className={styles.countBadge}>
            {completedEvaluations}/{totalEvaluations} {totalEvaluations === 1 ? "avaliação" : "avaliações"}
          </span>
        }
        collapsibleContent={
          <div className={styles.evaluationsList}>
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
                  canManageResources={canManageResources}
                  currentUserId={currentUserId}
                />
              </motion.div>
            ))}
          </div>
        }
      />
    </div>
  );
};

export default ProjectEvaluationGroupCard;
