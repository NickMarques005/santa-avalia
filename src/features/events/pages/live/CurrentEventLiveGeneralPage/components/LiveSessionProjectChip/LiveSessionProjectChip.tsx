import React from "react";
import clsx from "clsx";
import { TbAlertTriangle, TbCheck, TbLoader2 } from "react-icons/tb";
import type {
  LiveSessionProjectProgress,
  LiveSessionProjectState,
} from "@/features/events/types/event.live.overview.types";
import LiveEvaluationsCount from "../LiveEvaluationsCount/LiveEvaluationsCount";
import styles from "./LiveSessionProjectChip.module.scss";

const STATE_LABEL: Record<LiveSessionProjectState, string> = {
  completed: "Concluído",
  in_progress: "Em avaliação",
  pending: "Aguardando",
  unassigned: "Sem avaliador",
};

const StateMark: React.FC<{ state: LiveSessionProjectState }> = ({ state }) => {
  if (state === "completed") return <TbCheck size={14} strokeWidth={3} />;
  if (state === "in_progress") return <TbLoader2 size={14} />;
  if (state === "unassigned") return <TbAlertTriangle size={14} />;
  return null;
};

interface LiveSessionProjectChipProps {
  project: LiveSessionProjectProgress;
  // Opcional — quando informado, o chip vira clicável (usado pelo popover/
  // drawer de detalhes da sessão pra navegar até o projeto). Sem isso, o chip
  // continua puramente informativo (uso original na aba Visão Geral).
  onClick?: () => void;
}

const LiveSessionProjectChip: React.FC<LiveSessionProjectChipProps> = ({ project, onClick }) => (
  <li
    className={clsx(styles.chip, styles[`state-${project.state}`], onClick && styles.clickable)}
    onClick={onClick}
    role={onClick ? "button" : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={
      onClick
        ? (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClick();
            }
          }
        : undefined
    }
  >
    <span className={styles.mark} role="img" aria-label={STATE_LABEL[project.state]}>
      <StateMark state={project.state} />
    </span>

    <div className={styles.content}>
      <span className={styles.name} title={project.projectName}>
        {project.projectName}
      </span>
      <LiveEvaluationsCount completed={project.completedEvaluations} total={project.totalEvaluations} />
    </div>
  </li>
);

export default LiveSessionProjectChip;
