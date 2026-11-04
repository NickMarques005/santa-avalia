import React from "react";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import { formatScore } from "@/shared/lib/scoring/gradeMode";
import styles from "./FinalGradeField.module.scss";

/**
 * Nota final digitada pelo avaliador — só no modo manual (opt-in do organizador, formulário sem pontuação automática).
 * Fica dentro do painel "Finalizar avaliação": nota inválida mantém o painel aberto e mostra o erro aqui. O servidor
 * valida de novo (faixa 0..maxScore) — esta validação é só conforto.
 */
const FinalGradeField: React.FC = () => {
  const { maxScore, manualFinalGrade, setManualFinalGrade, manualFinalGradeError } = useSubmitWithScoring();

  return (
    <div className={styles.field}>
      <FormInputField
        id="evaluation-final-grade"
        inputMode="decimal"
        autoComplete="off"
        value={manualFinalGrade}
        onChange={(event) => setManualFinalGrade(event.target.value)}
        placeholder={`0 a ${formatScore(maxScore)}`}
        showTitle
        title={`Nota final (0 a ${formatScore(maxScore)})`}
        errorMessage={manualFinalGradeError ?? undefined}
        required
        autoFocus
      />
    </div>
  );
};

export default FinalGradeField;
