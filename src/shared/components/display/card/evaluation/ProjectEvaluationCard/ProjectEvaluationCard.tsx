import React from "react";
import styles from "./ProjectEvaluationCard.module.scss";
import { ProjectCompactEvaluation } from "@/shared/types/features/project/public-project.types";
import clsx from "clsx";
import { LuClipboardCheck, LuClipboardList, LuClipboardX, LuUser } from "react-icons/lu";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { getNameInitials } from "@/shared/utils/string/textHelpers";

interface ProjectEvaluationCardProps {
  evaluation: ProjectCompactEvaluation;
  className?: string;
}

function gradeColorClass(grade: number): string {
  if (grade >= 9) return styles.gradeGreen;
  if (grade >= 7) return styles.gradeAmber;
  return styles.gradeRed;
}

const ThumbArea: React.FC<{
  evaluation: ProjectCompactEvaluation;
}> = ({ evaluation }) => {
  const Icon =
    evaluation.status === "no_show"
      ? LuClipboardX
      : evaluation.status === "not_evaluated"
        ? LuClipboardList
        : LuClipboardCheck;
  return (
    <div
      className={clsx(styles.thumb, {
        [styles.thumbCompleted]: evaluation.status === "completed",
        [styles.thumbPending]: evaluation.status === "not_evaluated",
        [styles.thumbNoShow]: evaluation.status === "no_show",
      })}
    >
      {evaluation.formImageUrl ? (
        <img
          src={evaluation.formImageUrl}
          alt="Formulário de avaliação"
          className={styles.thumbImg}
        />
      ) : (
        <div className={clsx(styles.thumbIconWrap)}>
          {Icon && <Icon size={22} color="rgba(255,255,255,0.92)" />}
        </div>
      )}
    </div>
  );
};

const StatusBadge: React.FC<{
  status: ProjectCompactEvaluation["status"];
}> = ({ status }) => {
  const config = {
    completed: {
      label: "Avaliado",
      className: styles.badgeCompleted,
    },
    not_evaluated: {
      label: "Pendente",
      className: styles.badgePending,
    },
    no_show: {
      label: "Não compareceu",
      className: styles.badgeNoShow,
    },
  } as const;
  const { label, className } = config[status];
  return (
    <span className={clsx(styles.badge, className)}>
      <span className={styles.badgeDot} />
      {label}
    </span>
  );
};
const EvaluatorAvatar: React.FC<{
  name: string;
  avatarUrl?: string | null;
  isPending: boolean;
}> = ({ name, avatarUrl, isPending }) => {
  if (avatarUrl) {
    return <img src={avatarUrl} alt={name} className={styles.avatarImg} />;
  }
  if (isPending) {
    return (
      <div
        className={clsx(styles.avatarFallback, styles.avatarFallbackNeutral)}
      >
        <LuUser size={13} color="var(--color-text-tertiary)" />
      </div>
    );
  }
  return (
    <div className={styles.avatarFallback}>
      <span className={styles.avatarInitials}>{getNameInitials(name)}</span>
    </div>
  );
};

const GradePill: React.FC<{
  evaluation: ProjectCompactEvaluation;
}> = ({ evaluation }) => {
  if (evaluation.status === "no_show") {
    return (
      <div className={clsx(styles.gradePill, styles.gradeRed)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueSm)}>
          N/A
        </span>
      </div>
    );
  }
  if (evaluation.status === "not_evaluated" || evaluation.finalGrade == null) {
    return (
      <div className={clsx(styles.gradePill, styles.gradePending)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueMd)}>—</span>
        <span className={styles.gradeMax}>/10</span>
      </div>
    );
  }
  return (
    <div
      className={clsx(styles.gradePill, gradeColorClass(evaluation.finalGrade))}
    >
      <span className={styles.gradeValue}>
        {evaluation.finalGrade.toFixed(1)}
      </span>
      <span className={styles.gradeMax}>/10</span>
    </div>
  );
};

const ProjectEvaluationCard: React.FC<ProjectEvaluationCardProps> = ({
  evaluation,
  className,
}) => {
  const isCompleted = evaluation.status === "completed";
  const isNoShow = evaluation.status === "no_show";
  const isPending = evaluation.status === "not_evaluated";
  const evaluatorSub =
    isCompleted && evaluation.submittedAt
      ? formatDateCompactLabel(evaluation.submittedAt)
      : isPending
        ? "Ainda não avaliado"
        : "Presente na banca";
  const contextText = isPending
    ? "Aguardando o envio da avaliação por este avaliador."
    : isNoShow
      ? "O grupo não estava presente durante a sessão deste avaliador."
      : null;
  return (
    <div className={clsx(styles.card, className)}>
      <ThumbArea evaluation={evaluation} />

      <div className={styles.body}>
        <div className={styles.leftContainer}>
          <div className={styles.evaluatorArea}>
            <EvaluatorAvatar
              name={evaluation.evaluatorName}
              avatarUrl={evaluation.evaluatorAvatar}
              isPending={isPending}
            />
            <div className={styles.evaluatorInfo}>
              <span className={styles.evaluatorName}>
                {evaluation.evaluatorName}
              </span>
              <span className={styles.evaluatorSub}>{evaluatorSub}</span>
            </div>
          </div>
          <div className={styles.contentArea}>
            {isCompleted && evaluation.generalFeedback ? (
              <p className={styles.feedback}>{evaluation.generalFeedback}</p>
            ) : contextText ? (
              <p className={styles.contextText}>{contextText}</p>
            ) : null}
          </div>
        </div>

        <div className={styles.rightContainer}>
          <StatusBadge status={evaluation.status} />
          <GradePill evaluation={evaluation} />
        </div>
      </div>
    </div>
  );
};
export default ProjectEvaluationCard;
