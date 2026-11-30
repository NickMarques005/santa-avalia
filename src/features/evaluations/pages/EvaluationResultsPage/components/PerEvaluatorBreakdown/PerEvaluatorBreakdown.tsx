import React from "react";
import clsx from "clsx";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import {
  LuChevronRight,
  LuCircleSlash,
  LuEye,
  LuEyeOff,
  LuRotateCcw,
  LuStar,
  LuTriangleAlert,
  LuUsers,
  LuX,
} from "react-icons/lu";
import styles from "./PerEvaluatorBreakdown.module.scss";
import { PerEvaluatorBreakdownProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import StatusBadge from "@/shared/components/primitives/badge/StatusBadge";
import { formatDeviationLabel } from "@/features/evaluations/helpers/evaluationConsolidation.helpers";
import { getInitials } from "@/shared/utils/string/getInitials";
import { formatFinalGrade } from "@/shared/utils/points/formatFinalGrade";

const STAR_COUNT = 5;

// Estrelas pelo PERCENTUAL (escala-independente), arredondado.
function starsFromPercentage(percentage: number | null | undefined): number {
  if (percentage == null || percentage <= 0) return 0;
  return Math.max(0, Math.min(STAR_COUNT, Math.round((percentage / 100) * STAR_COUNT)));
}

const PerEvaluatorBreakdown: React.FC<PerEvaluatorBreakdownProps> = ({
  entries,
  maxScore,
  hasGrade = true,
  canToggleDiscard = true,
  onToggleDiscard,
  onTogglePublicFeedback,
  onViewDetails,
  pendingEvaluationId,
}) => {

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>
          <LuUsers size={18} />
        </span>
        <div className={styles.headerText}>
          <h2 className={styles.headerTitle}>Avaliadores que avaliaram</h2>
          <span className={styles.headerSubtitle}>
            {hasGrade ? "Veja as notas e o feedback de cada avaliador" : "Veja quem avaliou e o feedback de cada avaliador"}
          </span>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className={styles.empty}>
          Nenhuma avaliação concluída para este vínculo ainda.
        </div>
      ) : (
        <div className={styles.list}>
          {entries.map((entry) => {
            const isDiscarded = entry.discarded;
            const name = entry.evaluatorName ?? "Avaliador";
            const filledStars = starsFromPercentage(entry.percentage);

            return (
              <div key={entry.evaluationId} className={styles.row}>
              <div className={clsx(styles.rowMain, isDiscarded && styles.rowDiscarded)}>
                <div className={styles.identity}>
                  <div className={styles.avatar}>
                    <span>{getInitials(name)}</span>
                  </div>

                  <div className={styles.identityText}>
                    <span className={styles.name}>
                      {name}
                      {entry.isExternal && <ExternalEvaluatorBadge />}
                      {entry.isInvited && <ExternalEvaluatorBadge variant="invited" />}
                    </span>
                    {entry.weight !== 1 && <span className={styles.role}>Peso {entry.weight}</span>}

                    {entry.grade !== null && (
                      <span className={styles.ratingRow}>
                        <span className={styles.stars} aria-hidden="true">
                          {Array.from({ length: STAR_COUNT }, (_, i) => (
                            <LuStar
                              key={i}
                              size={13}
                              className={clsx(
                                styles.star,
                                i < filledStars && styles.starFilled,
                              )}
                              color={i < filledStars ? "currentColor" : "none"}
                            />
                          ))}
                        </span>
                        <span className={styles.grade}>
                          {formatFinalGrade(entry.grade)}
                          <span className={styles.gradeMax}> / {maxScore}</span>
                        </span>
                      </span>
                    )}

                    {entry.outlier && entry.deviation !== null && !isDiscarded && (
                      <span className={styles.outlierBadge}>
                        <LuTriangleAlert size={11} />
                        {formatDeviationLabel(entry.deviation)} em relação à
                        média
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.feedback}>
                  {entry.generalFeedback ? (
                    <>
                      <p className={styles.feedbackText}>
                        “{entry.generalFeedback}”
                      </p>
                      {entry.publicFeedbackHidden && (
                        <StatusBadge label="Oculto na página pública" tone="danger" size="sm" />
                      )}
                    </>
                  ) : (
                    <p className={styles.feedbackEmpty}>
                      Este avaliador não deixou um comentário geral.
                    </p>
                  )}
                </div>

                <div className={styles.actions}>
                  <Button
                    variant="outline"
                    scheme="neutral"
                    size="xs"
                    rightIcon={LuChevronRight}
                    onClick={() => onViewDetails(entry.evaluationId)}
                  >
                    Ver detalhes
                  </Button>
                  {entry.generalFeedback && onTogglePublicFeedback && (
                    <IconToggleButton
                      icon={entry.publicFeedbackHidden ? LuEye : LuEyeOff}
                      ariaLabel={
                        entry.publicFeedbackHidden
                          ? "Mostrar comentário na página pública"
                          : "Esconder comentário da página pública"
                      }
                      title={
                        entry.publicFeedbackHidden
                          ? "Mostrar comentário na página pública"
                          : "Esconder comentário da página pública"
                      }
                      scheme="neutral"
                      variant="outline"
                      size="xs"
                      isLoading={pendingEvaluationId === entry.evaluationId}
                      onClick={() => onTogglePublicFeedback(entry, !entry.publicFeedbackHidden)}
                    />
                  )}
                  {canToggleDiscard && onToggleDiscard && <IconToggleButton
                    icon={isDiscarded ? LuRotateCcw : LuX}
                    ariaLabel={
                      isDiscarded
                        ? "Restaurar avaliação"
                        : "Descartar avaliação"
                    }
                    title={
                      isDiscarded
                        ? "Restaurar avaliação"
                        : "Descartar avaliação"
                    }
                    scheme={"neutral"}
                    variant="outline"
                    size="xs"
                    isLoading={pendingEvaluationId === entry.evaluationId}
                    onClick={() => onToggleDiscard(entry, !isDiscarded)}
                  />}
                </div>
              </div>
              {isDiscarded && (
                <div className={styles.discardNote}>
                  <LuCircleSlash size={14} aria-hidden="true" />
                  <span className={styles.discardNoteText}>
                    <span className={styles.discardNoteLabel}>Descartada da consolidação</span>
                    {entry.discardReason ? ` — ${entry.discardReason}` : " (sem motivo informado)"}
                  </span>
                </div>
              )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PerEvaluatorBreakdown;
