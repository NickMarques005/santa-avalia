import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TbClipboardCheck } from "react-icons/tb";
import styles from "./SessionEvaluationsCard.module.scss";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import ProjectEvaluationGroupCard from "./components/ProjectEvaluationGroupCard";
import { countGroupStatuses } from "@/features/events/subfeatures/live/helpers/countGroupStatuses";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface SessionEvaluationsCardProps {
  group: OccurrenceEvaluationGroup;
  canGrade: boolean;
  currentUserId?: string;
  focusProjectId?: string | null;
}

const SessionEvaluationsCard: React.FC<SessionEvaluationsCardProps> = ({
  group,
  canGrade,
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

  const { total: totalEvaluations, completed: completedEvaluations } = countGroupStatuses(group);
  const progressPct = totalEvaluations > 0 ? Math.round((completedEvaluations / totalEvaluations) * 100) : 0;
  const headTone =
    totalEvaluations > 0 && completedEvaluations === totalEvaluations
      ? "done"
      : totalEvaluations === 0 || group.temporalState === "ended"
        ? "muted"
        : "active";

  return (
    <div className={styles.card}>
      <CustomCollapsibleSection
        defaultExpanded
        className={styles.collapsibleSection}
        titleContent={
          <div className={styles.titleBlock}>
            <span
              className={`${styles.headIcon} ${styles[`tone_${headTone}`]}`}
              style={{ "--progress": progressPct } as React.CSSProperties}
            >
              <svg
                className={styles.progressRing}
                viewBox="0 0 56 56"
                role="img"
                aria-label={`${completedEvaluations} de ${totalEvaluations} avaliações concluídas`}
              >
                <rect className={styles.progressTrack} x="1" y="1" width="54" height="54" rx="13" />
                <rect
                  className={styles.progressBar}
                  x="1"
                  y="1"
                  width="54"
                  height="54"
                  rx="13"
                  pathLength={100}
                />
              </svg>
              <TbClipboardCheck size={22} aria-hidden="true" />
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
              illustrationSrc={images.state_images.illustrations.small_calendar_empty}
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
                  transition={{ duration: 0.25, delay: index * 0.05, ease: "easeOut" }}
                >
                  <ProjectEvaluationGroupCard
                    project={project}
                    canGrade={canGrade}
                    currentUserId={currentUserId}
                    dueAt={group.occurrence.endsAt}
                    defaultExpanded={
                      focusProjectId === project.projectId || (!focusProjectId && index === 0)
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
