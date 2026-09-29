import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TbClipboardCheck } from "react-icons/tb";
import styles from "./SessionEvaluationsCard.module.scss";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import ProjectEvaluationGroupCard from "./components/ProjectEvaluationGroupCard";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface SessionEvaluationsCardProps {
  group: OccurrenceEvaluationGroup;
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  focusProjectId?: string | null;
}

const SessionEvaluationsCard: React.FC<SessionEvaluationsCardProps> = ({
  group,
  canGrade,
  canManageResources,
  currentUserId,
  focusProjectId,
}) => {
  // Reabre o card do projeto focado quando ?projectId= muda — mesma técnica de
  // remount por key usada na lista original (CustomCollapsibleSection só lê
  // defaultExpanded na montagem).
  const [focusVersion, setFocusVersion] = useState(0);
  useEffect(() => {
    if (focusProjectId) setFocusVersion((v) => v + 1);
  }, [focusProjectId]);

  const totalEvaluations = group.projects.reduce(
    (acc, p) =>
      acc +
      p.formAssignments.reduce((sum, fa) => sum + fa.evaluators.length, 0),
    0,
  );
  const completedEvaluations = group.projects.reduce(
    (acc, p) =>
      acc +
      p.formAssignments.reduce(
        (sum, fa) =>
          sum +
          fa.evaluators.filter((row) => row.evaluation?.status === "completed")
            .length,
        0,
      ),
    0,
  );

  return (
    <div className={styles.card}>
      <CustomCollapsibleSection
        defaultExpanded
        titleContent={
          <div className={styles.titleBlock}>
            <span className={styles.headIcon} aria-hidden="true">
              <TbClipboardCheck size={22} />
            </span>
            <div className={styles.titleText}>
              <h1 className={styles.title}>
                {group.isUnassigned ? "Avaliações sem sessão" : "Avaliações da sessão"}
              </h1>
              <h2 className={styles.subtitle}>
                {group.isUnassigned
                  ? "Disponíveis durante todo o período do evento"
                  : group.occurrence.meta?.title ?? "Sessão"}
              </h2>
            </div>
          </div>
        }
        extraContent={
          <span className={styles.countBadge}>
            {completedEvaluations} de {totalEvaluations} avaliações
          </span>
        }
        collapsibleContent={
          group.projects.length === 0 ? (
            <EmptyStateFallback
              title="Nenhum projeto designado"
              description="Nenhum vínculo de avaliação foi designado a esta sessão ainda."
              illustrationSrc={
                images.state_images.illustrations.small_calendar_empty
              }
              size="small"
              showCircularBackground={true}
              centered={true}
            />
          ) : (
            <div className={styles.projectsList}>
              {group.projects.map((project, index) => (
                <motion.div
                  key={`${project.projectId}-${focusVersion}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                >
                  <ProjectEvaluationGroupCard
                    project={project}
                    canGrade={canGrade}
                    canManageResources={canManageResources}
                    currentUserId={currentUserId}
                    defaultExpanded={
                      focusProjectId === project.projectId ||
                      (!focusProjectId && index === 0)
                    }
                  />
                </motion.div>
              ))}
            </div>
          )
        }
      />
    </div>
  );
};

export default SessionEvaluationsCard;
