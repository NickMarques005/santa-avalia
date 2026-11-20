import React from "react";
import { LuCircleCheck, LuCircleX, LuTrophy, LuUsers } from "react-icons/lu";
import styles from "./EvaluatorProjectResultCard.module.scss";
import type { EvaluatorProjectResultCardProps } from "./types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";

/**
 * Resultado do PROJETO para quem o avaliou (evento terminado e `evaluation.resultsVisibleToEvaluators` ligado): nota,
 * posição e nota por formulário. Sem pesos, descartes nem notas dos outros avaliadores — isso é da organização.
 */
const EvaluatorProjectResultCard: React.FC<EvaluatorProjectResultCardProps> = ({
  result,
  passed = null,
  partialNote = "Resultado parcial: ainda pode mudar até o evento ser encerrado.",
}) => {
  const graded = hasFinalGrade(result.displayScore);
  const positionLabel =
    result.rank === null
      ? "Sem posição"
      : `${result.rank}º de ${result.rankedCount}${result.tied ? " (empate)" : ""}`;

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>Resultado do projeto</span>
        <h3 className={styles.title}>{result.projectName}</h3>
        {passed !== null && (
          <EventResourceStatusBadge
            label={passed ? "Aprovado" : "Reprovado"}
            icon={passed ? LuCircleCheck : LuCircleX}
            variant={passed ? "success" : "danger"}
          />
        )}
      </header>

      <div className={styles.summary}>
        <div className={styles.block}>
          <span className={styles.label}>Nota do projeto</span>
          <span className={styles.grade}>
            {graded ? formatFinalGrade(result.displayScore) : NO_GRADE_LABEL}
            {graded && <span className={styles.gradeMax}>/ {result.displayMaxScore}</span>}
          </span>
        </div>

        <div className={styles.block}>
          <span className={styles.label}>Posição</span>
          <span className={styles.stat}>
            <LuTrophy size={16} />
            {positionLabel}
          </span>
        </div>

        <div className={styles.block}>
          <span className={styles.label}>Avaliações</span>
          <span className={styles.stat}>
            <LuUsers size={16} />
            {result.evaluationsCount}
          </span>
        </div>
      </div>

      {result.perFormScores.length > 0 && (
        <ul className={styles.forms}>
          {result.perFormScores.map((form) => (
            <li key={form.formAssignmentId} className={styles.formRow}>
              <span className={styles.formTitle}>{form.formTitle ?? "Formulário"}</span>
              <span className={styles.formScore}>
                {formatFinalGrade(form.score)} / {form.maxScore}
              </span>
            </li>
          ))}
        </ul>
      )}

      {result.status === "provisional" && (
        <p className={styles.note}>{partialNote}</p>
      )}
    </section>
  );
};

export default EvaluatorProjectResultCard;
