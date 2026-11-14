import React, { useLayoutEffect, useRef, useState } from "react";
import styles from "./ProjectEvaluationCard.module.scss";
import type { PublicProjectEvaluation } from "@/features/projects/types/project.public.types";
import clsx from "clsx";
import { FaRegUser } from "react-icons/fa";
import { LuChevronDown } from "react-icons/lu";
import StatusBadge from "@/shared/components/primitives/badge/StatusBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { getInitials } from "@/shared/utils/string/getInitials";
import images from "@/shared/utils/ui/images/images";

// Avaliação ENVIADA na página PÚBLICA do projeto (contrato `PublicProjectEvaluation`). O nome/avatar do avaliador vêm
// `null` quando o evento é anônimo; a nota está na escala `maxScore` do projeto (padrão 10).
interface ProjectEvaluationCardProps {
  evaluation: PublicProjectEvaluation;
  /** Escala da nota (a mesma do `avgGrade` do projeto). */
  maxScore?: number | null;
  /** Gestão vendo um evento anônimo: o nome aparece aqui, mas não para o público. */
  anonymousToPublic?: boolean;
  className?: string;
}

const DEFAULT_MAX_SCORE = 10;
const THUMB_ILLUSTRATION = images.main_images.icons.public_evaluation_icon;

// Cor pela proporção da escala (≥90% verde, ≥70% âmbar), não pelo valor bruto — vale para qualquer `maxScore`.
function gradeColorClass(grade: number, maxScore: number): string {
  const ratio = maxScore > 0 ? grade / maxScore : 0;
  if (ratio >= 0.9) return styles.gradeGreen;
  if (ratio >= 0.7) return styles.gradeAmber;
  return styles.gradeRed;
}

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
        <FaRegUser size={14} color="var(--color-text-tertiary)" />
      </div>
    );
  }
  return (
    <div className={styles.avatarFallback}>
      <span className={styles.avatarInitials}>{getInitials(name)}</span>
    </div>
  );
};

// Comentário em 1 linha; "Ver mais" só aparece se o texto realmente transborda. Clicar expande/recolhe.
const FeedbackText: React.FC<{ text: string }> = ({ text }) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const measure = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, expanded]);

  const canToggle = overflowing || expanded;

  return (
    <button
      type="button"
      className={clsx(styles.feedback, canToggle && styles.feedbackToggleable)}
      onClick={canToggle ? () => setExpanded((v) => !v) : undefined}
      aria-expanded={canToggle ? expanded : undefined}
      tabIndex={canToggle ? 0 : -1}
    >
      <span ref={textRef} className={clsx(styles.feedbackText, !expanded && styles.feedbackClamped)}>
        {text}
      </span>
      {canToggle && (
        <span className={styles.feedbackToggle}>
          {expanded ? "Ver menos" : "Ver mais"}
          <LuChevronDown size={14} className={clsx(styles.feedbackChevron, expanded && styles.feedbackChevronUp)} />
        </span>
      )}
    </button>
  );
};

const GradePill: React.FC<{ grade: number | null; maxScore: number }> = ({
  grade,
  maxScore,
}) => {
  if (grade == null) {
    // Formulário sem nota: a avaliação foi enviada, só não há nota.
    return (
      <div className={clsx(styles.gradePill, styles.gradePending)}>
        <span className={clsx(styles.gradeValue, styles.gradeValueSm)}>
          Sem nota
        </span>
      </div>
    );
  }
  return (
    <div className={clsx(styles.gradePill, gradeColorClass(grade, maxScore))}>
      <span className={styles.gradeValue}>{grade.toFixed(1)}</span>
      <span className={styles.gradeMax}>/{maxScore}</span>
    </div>
  );
};

const ProjectEvaluationCard: React.FC<ProjectEvaluationCardProps> = ({
  evaluation,
  maxScore,
  anonymousToPublic = false,
  className,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.thumb}>
        <img src={THUMB_ILLUSTRATION} alt="" className={styles.thumbImage} loading="lazy" />
      </div>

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
              {evaluation.submittedAt && (
                <span className={styles.evaluatorSub}>
                  {formatDateCompactLabel(evaluation.submittedAt)}
                </span>
              )}
            </div>
          </div>
          {evaluation.generalFeedback?.trim() ? (
            <FeedbackText text={evaluation.generalFeedback.trim()} />
          ) : (
            <p className={styles.feedbackEmpty}>O avaliador não deixou um comentário geral.</p>
          )}
          {(anonymousToPublic || evaluation.feedbackHidden) && (
            <div className={styles.tags}>
              {anonymousToPublic && (
                <StatusBadge label="Anônimo para o público" size="sm" />
              )}
              {evaluation.feedbackHidden && (
                <StatusBadge label="Comentário oculto ao público" tone="danger" size="sm" />
              )}
            </div>
          )}
        </div>

        <div className={styles.rightContainer}>
          <GradePill grade={evaluation.finalGrade} maxScore={maxScore ?? DEFAULT_MAX_SCORE} />
        </div>
      </div>
    </div>
  );
};
export default ProjectEvaluationCard;
