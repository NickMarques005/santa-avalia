import React from "react";
import { LuFlag, LuSave } from "react-icons/lu";
import styles from "./EvaluationFooterBar.module.scss";
import { EvaluationFooterBarProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";

const EvaluationFooterBar: React.FC<EvaluationFooterBarProps> = ({
  evaluatorName,
  evaluatorAvatarUrl,
  evaluatorRoleLabel,
  onSave,
  onFinalize,
  isSaving = false,
  isSubmitting = false,
  disabled = false,
}) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.identity}>
        <div className={styles.avatar}>
          {evaluatorAvatarUrl ? (
            <img src={evaluatorAvatarUrl} alt={evaluatorName} />
          ) : (
            <span>{evaluatorName.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <div className={styles.identityText}>
          <span className={styles.identityHint}>Você está avaliando como</span>
          <span className={styles.identityName}>
            {evaluatorName} <span className={styles.identityRole}>· {evaluatorRoleLabel}</span>
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          scheme="neutral"
          variant="outline"
          size="md"
          leftIcon={LuSave}
          onClick={onSave}
          loading={isSaving}
          disabled={disabled}
        >
          Salvar avaliação
        </Button>
        <Button
          scheme="primary"
          variant="filled"
          size="md"
          leftIcon={LuFlag}
          onClick={onFinalize}
          loading={isSubmitting}
          disabled={disabled}
        >
          Finalizar avaliação
        </Button>
      </div>
    </footer>
  );
};

export default EvaluationFooterBar;
