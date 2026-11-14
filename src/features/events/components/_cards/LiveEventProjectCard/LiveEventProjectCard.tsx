import React from "react";
import clsx from "clsx";
import { FaRegFolderOpen } from "react-icons/fa6";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar/GenericProgressBar";
import { LIVE_PROJECT_STATE_CONFIG } from "@/features/events/constants/liveProjectControls.options";
import LiveProjectAssignedBadge from "./components/LiveProjectAssignedBadge/LiveProjectAssignedBadge";
import LiveProjectDisciplineBadges from "./components/LiveProjectDisciplineBadges/LiveProjectDisciplineBadges";
import type { LiveEventProjectCardProps } from "./types";
import styles from "./LiveEventProjectCard.module.scss";

const LiveEventProjectCard: React.FC<LiveEventProjectCardProps> = ({
  project,
  onClick,
  className,
}) => {
  // null = quem consulta não gerencia nem avalia o projeto: o andamento não é exibido.
  const stateConfig = project.evaluationState
    ? LIVE_PROJECT_STATE_CONFIG[project.evaluationState]
    : null;
  const stateColor = stateConfig?.color ?? "#9ca3af";
  const hasEvaluations = project.totalEvaluations > 0;
  const progress = hasEvaluations
    ? (project.completedEvaluations / project.totalEvaluations) * 100
    : 0;

  const avatarMembers = project.groupMembers.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar ?? undefined,
  }));

  return (
    <div
      className={clsx(styles.card, className)}
      style={{ "--state-color": stateColor } as React.CSSProperties}
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(project);
        }
      }}
    >
      <div
        className={clsx(
          styles.cover,
          !project.avatarUrl && styles.coverFallback,
        )}
      >
        {project.avatarUrl ? (
          <img src={project.avatarUrl} alt={project.name} loading="lazy" />
        ) : (
          <FaRegFolderOpen size={32} aria-hidden />
        )}

        {project.isAssignedToMe && (
          <LiveProjectAssignedBadge className={styles.assignedBadge} />
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title} title={project.name}>
          {project.name}
        </h3>

        <div className={styles.teamDisciplinesRow}>
          {avatarMembers.length > 0 && (
            <div className={styles.team}>
              <AvatarGroup
                members={avatarMembers}
                scheme="light"
                maxVisible={3}
                size={26}
                hasLabel={false}
              />
            </div>
          )}

          <LiveProjectDisciplineBadges
            disciplines={project.disciplines}
            projectName={project.name}
          />
        </div>

        {stateConfig ? (
          <>
            <div className={styles.progress}>
              <div className={styles.progressRow}>
                <GenericProgressBar
                  progress={progress}
                  height={6}
                  color={stateColor}
                  className={styles.progressBar}
                />
                <span className={styles.progressCount}>
                  {hasEvaluations
                    ? `${project.completedEvaluations}/${project.totalEvaluations}`
                    : "—"}
                </span>
              </div>
              <span className={styles.progressCaption}>
                {hasEvaluations
                  ? "avaliações concluídas"
                  : "nenhum avaliador designado"}
              </span>
            </div>

            <span className={styles.state}>{stateConfig.label}</span>
          </>
        ) : (
          <span className={styles.progressCaption}>Você não avalia este projeto</span>
        )}
      </div>
    </div>
  );
};

export default LiveEventProjectCard;
