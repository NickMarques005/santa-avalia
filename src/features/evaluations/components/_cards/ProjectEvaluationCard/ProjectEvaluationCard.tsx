import React from "react";
import styles from "./ProjectEvaluationCard.module.scss";
import type { PublicProjectEvaluation } from "@/features/projects/types/project.public.types";
import clsx from "clsx";
import {
  LuClipboardCheck,
  LuClipboardList,
  LuClipboardX,
  LuUser,
} from "react-icons/lu";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { getInitials } from "@/shared/utils/string/getInitials";

// Avaliação exibida na página PÚBLICA do projeto (contrato `PublicProjectEvaluation`). O nome/avatar do avaliador vêm
// `null` quando o evento é anônimo; a nota está na escala `maxScore` do projeto (padrão 10).
interface ProjectEvaluationCardProps {
  evaluation: PublicProjectEvaluation;
  /** Escala da nota (a mesma do `avgGrade` do projeto). */
  maxScore?: number | null;
  className?: string;
}

const DEFAULT_MAX_SCORE = 10;

// Cor pela proporção da escala (≥90% verde, ≥70% âmbar), não pelo valor bruto — vale para qualquer `maxScore`.
function gradeColorClass(grade: number, maxScore: number): string {
  const ratio = maxScore > 0 ? grade / maxScore : 0;
  if (ratio >= 0.9) return styles.gradeGreen;
  if (ratio >= 0.7) return styles.gradeAmber;
  return styles.gradeRed;
}

const ThumbArea: React.FC<{
  evaluation: PublicProjectEvaluation;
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
      <div className={clsx(styles.thumbIconWrap)}>
        <Icon size={22} color="rgba(255,255,255,0.92)" />
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{
  status: PublicProjectEvaluation["status"];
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
  name: string | null;
  avatarUrl?: string | null;
}> = ({ name, avatarUrl }) => {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name ?? "Avaliador"}
        className={styles.avatarImg}
      />
    );
  }
  // Avaliador anônimo (ou sem nome): ícone neutro em vez de iniciais.
  if (!name) {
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
      <span className={styles.avatarInitials}>{getInitials(name)}</span>
    </div>
  );
};

const GradePill: React.FC<{
  evaluation: PublicProjectEvaluation;
  maxScore: number;
}> = ({ evaluation, maxScore }) => {
  if (evaluation.status === "no_show") {
    return (
      <div className={clsx(styles.gradePill, styles.gradeRed)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueSm)}>
          N/A
        </span>
      </div>
    );
  }
  if (evaluation.status === "completed" && evaluation.finalGrade == null) {
    // Concluída em formulário sem nota: não é "pendente" — simplesmente não há nota.
    return (
      <div className={clsx(styles.gradePill, styles.gradePending)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueSm)}>
          Sem nota
        </span>
      </div>
    );
  }
  if (evaluation.status === "not_evaluated" || evaluation.finalGrade == null) {
    return (
      <div className={clsx(styles.gradePill, styles.gradePending)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueMd)}>—</span>
        <span className={styles.gradeMax}>/{maxScore}</span>
      </div>
    );
  }
  return (
    <div
      className={clsx(
        styles.gradePill,
        gradeColorClass(evaluation.finalGrade, maxScore),
      )}
    >
      <span className={styles.gradeValue}>
        {evaluation.finalGrade.toFixed(1)}
      </span>
      <span className={styles.gradeMax}>/{maxScore}</span>
    </div>
  );
};

const ProjectEvaluationCard: React.FC<ProjectEvaluationCardProps> = ({
  evaluation,
  maxScore,
  className,
}) => {
  const scale = maxScore ?? DEFAULT_MAX_SCORE;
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
              avatarUrl={evaluation.evaluatorAvatarUrl}
            />
            <div className={styles.evaluatorInfo}>
              <span className={styles.evaluatorName}>
                {evaluation.evaluatorName ?? "Avaliador anônimo"}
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
          <GradePill evaluation={evaluation} maxScore={scale} />
        </div>
      </div>
    </div>
  );
};
export default ProjectEvaluationCard;
