import React from "react";
import clsx from "clsx";
import { FaRegFolderOpen } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import type { LiveSessionProjectState } from "@/features/events/types/event.live.overview.types";
import LiveEvaluationsCount from "@/features/events/subfeatures/live/pages/CurrentEventLiveGeneralPage/components/LiveEvaluationsCount/LiveEvaluationsCount";
import type { CalendarSessionProject } from "../../../../types";
import { pluralize } from "../../../../helpers/calendarFormat";
import styles from "./ProjectSlide.module.scss";

const PROJECT_STATE_LABEL: Record<LiveSessionProjectState, string> = {
  completed: "Concluído",
  in_progress: "Em avaliação",
  pending: "Aguardando",
  open: "Aberto",
  unassigned: "Sem avaliador",
};

const MAX_DISCIPLINE_CHIPS = 2;

interface ProjectSlideProps {
  project: CalendarSessionProject;
  onOpen: (projectId: string) => void;
}

const ProjectSlide: React.FC<ProjectSlideProps> = ({ project, onOpen }) => {
  const extra = project.disciplines.length - MAX_DISCIPLINE_CHIPS;
  return (
    <button
      type="button"
      className={styles.project}
      onClick={() => onOpen(project.id)}
    >
      <AvatarWrap
        src={project.coverUrl}
        alt=""
        icon={FaRegFolderOpen}
        shape="rounded"
        scheme={"neutral"}
        size={56}
        fallbackIconSize={22}
        className={styles.avatar}
      />
      <span className={styles.body}>
        <span className={styles.top}>
          <span className={styles.name} title={project.name}>
            {project.name}
          </span>
          <span
            className={clsx(
              styles.stateChip,
              styles[`state-${project.projectStatus}`],
            )}
          >
            {PROJECT_STATE_LABEL[project.projectStatus]}
          </span>
        </span>
        {project.disciplines.length > 0 && (
          <span className={styles.chips}>
            {project.disciplines.slice(0, MAX_DISCIPLINE_CHIPS).map((name) => (
              <span key={name} className={styles.chip} title={name}>
                {name}
              </span>
            ))}
            {extra > 0 && <span className={styles.chip}>+{extra}</span>}
          </span>
        )}
        <span className={styles.meta}>
          {pluralize(project.groupSize, "aluno", "alunos")}
          {project.leaderName ? ` · Líder: ${project.leaderName}` : ""}
        </span>
        <LiveEvaluationsCount
          completed={project.evaluationsDone}
          total={project.evaluationsTotal}
        />
      </span>
    </button>
  );
};

export default ProjectSlide;
