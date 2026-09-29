import React, { useMemo } from "react";
import clsx from "clsx";
import {
  LuChevronRight,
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
import { formatDeviationLabel } from "@/features/evaluations/helpers/evaluationConsolidation.helpers";
import { getInitials } from "@/shared/utils/string/getInitials";

const STAR_COUNT = 5;

function starsFromGrade(grade: number | undefined, maxScore: number): number {
  if (!grade || maxScore <= 0) return 0;
  return Math.max(
    0,
    Math.min(STAR_COUNT, Math.round((grade / maxScore) * STAR_COUNT)),
  );
}

const PerEvaluatorBreakdown: React.FC<PerEvaluatorBreakdownProps> = ({
  evaluations,
  outliers,
  maxScore,
  evaluatorName,
  evaluatorAvatar,
  evaluatorRole,
  onToggleDiscard,
  onViewDetails,
  pendingEvaluationId,
}) => {
  const outlierMap = useMemo(
    () => new Map(outliers.map((o) => [o.evaluationId, o])),
    [outliers],
  );

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>
          <LuUsers size={18} />
        </span>
        <div className={styles.headerText}>
          <h2 className={styles.headerTitle}>Avaliadores que avaliaram</h2>
          <span className={styles.headerSubtitle}>
            Veja as notas e o feedback de cada avaliador
          </span>
        </div>
      </div>

      {evaluations.length === 0 ? (
        <div className={styles.empty}>
          Nenhuma avaliação concluída para este vínculo ainda.
        </div>
      ) : (
        <div className={styles.list}>
          {evaluations.map((evaluation) => {
            const outlier = outlierMap.get(evaluation.id);
            const isDiscarded = outlier?.discarded ?? false;
            const name = evaluatorName(evaluation.evaluatorId);
            const avatar = evaluatorAvatar(evaluation.evaluatorId);
            const role = evaluatorRole(evaluation.evaluatorId);
            const filledStars = starsFromGrade(evaluation.finalGrade, maxScore);

            return (
              <div
                key={evaluation.id}
                className={clsx(styles.row, isDiscarded && styles.rowDiscarded)}
              >
                <div className={styles.identity}>
                  <div className={styles.avatar}>
                    {avatar ? (
                      <img src={avatar} alt={name} />
                    ) : (
                      <span>{getInitials(name)}</span>
                    )}
                  </div>

                  <div className={styles.identityText}>
                    <span className={styles.name}>{name}</span>
                    {role && <span className={styles.role}>{role}</span>}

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
                        {evaluation.finalGrade?.toFixed(1) ?? "—"}
                        <span className={styles.gradeMax}> / {maxScore}</span>
                      </span>
                    </span>

                    {outlier && !isDiscarded && (
                      <span className={styles.outlierBadge}>
                        <LuTriangleAlert size={11} />
                        {formatDeviationLabel(outlier.deviation)} em relação à
                        média
                      </span>
                    )}
                    {isDiscarded && (
                      <span className={styles.discardedBadge}>Descartada</span>
                    )}
                  </div>
                </div>

                <div className={styles.feedback}>
                  {evaluation.generalFeedback ? (
                    <p className={styles.feedbackText}>
                      “{evaluation.generalFeedback}”
                    </p>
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
                    onClick={() => onViewDetails(evaluation.id)}
                  >
                    Ver detalhes
                  </Button>
                  <IconToggleButton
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
                    isLoading={pendingEvaluationId === evaluation.id}
                    onClick={() => onToggleDiscard(evaluation.id, !isDiscarded)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PerEvaluatorBreakdown;
