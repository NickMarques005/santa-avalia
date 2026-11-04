import React from "react";
import clsx from "clsx";
import { LuSigma, LuTriangleAlert, LuUsers } from "react-icons/lu";
import styles from "./ConsolidatedScoreSummary.module.scss";
import { ConsolidatedScoreSummaryProps } from "./types";
import { formatConsolidationMethodLabel } from "@/features/evaluations/helpers/evaluationConsolidation.helpers";
import images from "@/shared/utils/ui/images/images";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";

const ConsolidatedScoreSummary: React.FC<ConsolidatedScoreSummaryProps> = ({ result }) => {
  const maxScore = result.maxScore;
  const activeOutliers = result.outliers.filter((o) => !o.discarded);
  const illustrationSrc = images.evaluation_images.illustrations.evaluation_results_summary_illustration;
  const hasDiscarded = result.evaluationsDiscarded > 0;
  const noGrade = result.gradeMode === "none";
  const completedCount = result.entries.length + result.ungradedEntries.length;

  return (
    <div className={styles.summary}>
      <div className={styles.mainRow}>
        <div className={styles.illustrationCell}>
          <span className={styles.illustrationGlow} aria-hidden="true" />
          <span
            className={styles.illustration}
            style={{ "--summary-illustration": `url(${illustrationSrc})` } as React.CSSProperties}
            aria-hidden="true"
          />
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.gradeBlock}>
          <span className={styles.gradeLabel}>{noGrade ? "Avaliações concluídas" : "Nota consolidada"}</span>
          <span className={styles.gradeValue}>
            {noGrade ? (
              <>
                {completedCount}
                {result.expectedEvaluators > 0 && <span className={styles.gradeMax}>de {result.expectedEvaluators}</span>}
              </>
            ) : (
              <>
                {hasFinalGrade(result.finalGrade) ? formatFinalGrade(result.finalGrade) : NO_GRADE_LABEL}
                {hasFinalGrade(result.finalGrade) && <span className={styles.gradeMax}>/ {maxScore}</span>}
              </>
            )}
          </span>
          {!noGrade && (
            <span className={styles.gradeMethod}>
              <LuSigma size={12} />
              {formatConsolidationMethodLabel(result.effectiveMethod)}
            </span>
          )}
        </div>

        {!noGrade && (
          <>
            <span className={styles.divider} aria-hidden="true" />

            <div className={styles.statsGrid}>
              <div className={styles.statCell}>
                <span className={styles.statIcon}>
                  <LuUsers size={17} />
                </span>
                <span className={styles.statText}>
                  <span className={styles.statValue}>
                    {result.evaluationsConsidered}
                    {result.expectedEvaluators > 0 ? ` de ${result.expectedEvaluators}` : ""}
                  </span>
                  <span className={styles.statLabel}>Avaliações consideradas</span>
                </span>
              </div>

              <div className={styles.statCell}>
                <span className={clsx(styles.statIcon, hasDiscarded && styles.statIconWarning)}>
                  <LuTriangleAlert size={17} />
                </span>
                <span className={styles.statText}>
                  <span className={styles.statValue}>{result.evaluationsDiscarded}</span>
                  <span className={styles.statLabel}>Descartadas</span>
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {!noGrade && !result.countsForProject && (
        <div className={styles.outlierNotice}>
          <LuTriangleAlert size={14} />
          <span>
            {result.effectiveRound === null
              ? "Nenhuma avaliação com nota ainda: este vínculo não entra na nota do projeto."
              : `Esta rodada não conta para a nota do projeto (vale a rodada ${result.effectiveRound}).`}
          </span>
        </div>
      )}

      {result.weightsFallback && (
        <div className={styles.outlierNotice}>
          <LuTriangleAlert size={14} />
          <span>
            O evento usa média ponderada, mas nenhum avaliador deste vínculo tem peso definido — foi aplicada a média simples.
          </span>
        </div>
      )}

      {noGrade && (
        <div className={styles.outlierNotice}>
          <LuTriangleAlert size={14} />
          <span>Este formulário não gera nota. Abra cada avaliação para ver as respostas.</span>
        </div>
      )}

      {activeOutliers.length > 0 && (
        <div className={styles.outlierNotice}>
          <LuTriangleAlert size={14} />
          <span>
            {activeOutliers.length === 1
              ? "1 avaliação destoa significativamente da média do grupo."
              : `${activeOutliers.length} avaliações destoam significativamente da média do grupo.`}
          </span>
        </div>
      )}
    </div>
  );
};

export default ConsolidatedScoreSummary;
