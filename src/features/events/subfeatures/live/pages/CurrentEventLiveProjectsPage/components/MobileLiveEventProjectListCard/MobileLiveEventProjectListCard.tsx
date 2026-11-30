import React from "react";
import clsx from "clsx";
import { FaRegFolderOpen, FaStar } from "react-icons/fa6";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar/GenericProgressBar";
import { LIVE_PROJECT_STATE_CONFIG } from "@/features/events/constants/liveProjectControls.options";
import type { MobileLiveEventProjectListCardProps } from "./types";
import styles from "./MobileLiveEventProjectListCard.module.scss";

// Versão compacta do LiveEventProjectCard pra isMobileLargeDown: só o que o
// usuário precisa ver de relance — capa pequena, nome, estado e progresso das
// avaliações (+ estrela quando o projeto é dele). Membros e disciplinas ficam
// pro drawer de detalhes, aberto no toque.
const MobileLiveEventProjectListCard: React.FC<MobileLiveEventProjectListCardProps> = ({
  project,
  onClick,
  className,
}) => {
  // null = quem consulta não gerencia nem avalia o projeto: o andamento não é exibido.
  const stateConfig = project.evaluationState ? LIVE_PROJECT_STATE_CONFIG[project.evaluationState] : null;
  const stateColor = stateConfig?.color ?? "#9ca3af";
  // Aberto e ninguém pegou: ainda não há avaliação para contar.
  const hasEvaluations = project.totalEvaluations > 0 && project.evaluationState !== "open";
  const progress = hasEvaluations ? (project.completedEvaluations / project.totalEvaluations) * 100 : 0;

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
      <div className={clsx(styles.cover, !project.avatarUrl && styles.coverFallback)}>
        {project.avatarUrl ? (
          <img src={project.avatarUrl} alt={project.name} loading="lazy" />
        ) : (
          <FaRegFolderOpen size={22} aria-hidden />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.title} title={project.name}>
            {project.name}
          </h3>
          {project.isAssignedToMe && (
            <span className={styles.assigned} title="Designado a você" aria-label="Designado a você">
              <FaStar size={10} aria-hidden />
            </span>
          )}
        </div>

        {stateConfig ? (
          <>
            <div className={styles.stateRow}>
              <span className={styles.state}>{stateConfig.label}</span>
              <span className={styles.progressCount}>
                {hasEvaluations ? `${project.completedEvaluations}/${project.totalEvaluations}` : "—"}
              </span>
            </div>

            <GenericProgressBar progress={progress} height={4} color={stateColor} />
          </>
        ) : (
          <span className={styles.state}>Você não avalia este projeto</span>
        )}
      </div>
    </div>
  );
};

export default MobileLiveEventProjectListCard;
