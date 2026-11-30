import React, { useState } from "react";
import { LuArrowUpRight, LuUsers } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import type { PostEventParticipation } from "@/features/events/types/event.postEvent.types";
import { PARTICIPATION_STATUS, formatScore } from "../../helpers/postEventDisplay.helper";
import PostEventPill from "../PostEventPill";
import ProjectCoverAvatar from "@/shared/components/display/ranking/ProjectCoverAvatar";
import styles from "./PostEventParticipationSection.module.scss";

interface PostEventParticipationSectionProps {
  participation: PostEventParticipation;
  onOpenEvaluation: (evaluationId: string) => void;
}

const COLLAPSED_LIMIT = 6;

const PostEventParticipationSection: React.FC<PostEventParticipationSectionProps> = ({
  participation,
  onOpenEvaluation,
}) => {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? participation.items : participation.items.slice(0, COLLAPSED_LIMIT);
  const hidden = participation.items.length - items.length;

  return (
    <PageSectionCard
      title="Sua participação"
      description="Projetos atribuídos a você e o status de cada avaliação."
      icon={LuUsers}
      hasDivider={false}
      variant="plain"
      headerRight={
        <span className={styles.summary}>
          {participation.completed} {participation.completed === 1 ? "realizada" : "realizadas"} ·{" "}
          {participation.notCompleted} {participation.notCompleted === 1 ? "não realizada" : "não realizadas"}
        </span>
      }
    >
      <div className={styles.grid}>
        {items.map((item) => {
          const status = PARTICIPATION_STATUS[item.status];
          return (
            <button
              key={item.evaluationId}
              type="button"
              className={styles.card}
              onClick={() => onOpenEvaluation(item.evaluationId)}
            >
              <div className={styles.top}>
                <ProjectCoverAvatar image={item.projectImage} />
                <div className={styles.names}>
                  <strong title={item.projectName}>{item.projectName}</strong>
                  <span>{item.disciplineName ?? "Projeto"}</span>
                </div>
                <LuArrowUpRight size={16} className={styles.arrow} aria-hidden="true" />
              </div>
              <div className={styles.bottom}>
                <PostEventPill label={status.label} tone={status.tone} />
                {item.graded ? (
                  <span className={styles.grade}>
                    <small>Nota</small>
                    {item.grade != null ? (
                      <>
                        <strong>{formatScore(item.grade)}</strong>
                        <em>/ {formatScore(item.maxScore)}</em>
                      </>
                    ) : (
                      <strong className={styles.gradeEmpty}>—</strong>
                    )}
                  </span>
                ) : (
                  <span className={styles.noScore} title="Formulário de coleta: esta avaliação não gera nota.">
                    Sem pontuação
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {(hidden > 0 || expanded) && participation.items.length > COLLAPSED_LIMIT && (
        <button type="button" className={styles.toggle} onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Mostrar menos" : `Mostrar todas (${participation.items.length})`}
        </button>
      )}
    </PageSectionCard>
  );
};

export default PostEventParticipationSection;
