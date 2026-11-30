import React from "react";
import clsx from "clsx";
import { TbAlertTriangle, TbCheck, TbLoader2, TbLockOpen } from "react-icons/tb";
import { LuFolder } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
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
  open: "Aberto · aguardando avaliador",
  unassigned: "Sem avaliador",
};

const StateMark: React.FC<{ state: LiveSessionProjectState }> = ({ state }) => {
  if (state === "completed") return <TbCheck size={14} strokeWidth={3} />;
  if (state === "in_progress") return <TbLoader2 size={14} />;
  if (state === "unassigned") return <TbAlertTriangle size={14} />;
  if (state === "open") return <TbLockOpen size={14} />;
  return null;
};

interface LiveSessionProjectChipProps {
  project: LiveSessionProjectProgress;
  // Opcional — quando informado, o chip vira clicável. Sem isso, é puramente informativo.
  onClick?: () => void;
}

// Card de projeto do slider da sessão: avatar do projeto (com fallback), nome e descrição (2 linhas), equipe e
// andamento das avaliações. A cor da borda/marca acompanha o estado do projeto na sessão.
const LiveSessionProjectChip: React.FC<LiveSessionProjectChipProps> = ({ project, onClick }) => {
  const members = project.groupMembers ?? [];

  return (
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
      <div className={styles.top}>
        {project.imageUrl ? (
          <img src={project.imageUrl} alt="" className={styles.avatar} />
        ) : (
          <span className={styles.avatarFallback} aria-hidden="true">
            <LuFolder size={18} />
          </span>
        )}

        <span className={styles.name} title={project.projectName}>
          {project.projectName}
        </span>

        <span className={styles.mark} role="img" aria-label={STATE_LABEL[project.state]} title={STATE_LABEL[project.state]}>
          <StateMark state={project.state} />
        </span>
      </div>

      {project.description && <p className={styles.description}>{project.description}</p>}

      <div className={styles.footer}>
        {members.length > 0 && (
          <AvatarGroup
            members={members.map((member) => ({ id: member.id, name: member.name, avatar: member.avatar ?? undefined }))}
            count={members.length}
            scheme="light"
            size={24}
            maxVisible={3}
            hasLabel={false}
          />
        )}
        <LiveEvaluationsCount
          completed={project.completedEvaluations}
          total={project.totalEvaluations}
          className={styles.count}
        />
      </div>
    </li>
  );
};

export default LiveSessionProjectChip;
