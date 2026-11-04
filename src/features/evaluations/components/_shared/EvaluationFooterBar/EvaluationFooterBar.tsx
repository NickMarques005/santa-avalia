import React from "react";
import { LuFlag } from "react-icons/lu";
import styles from "./EvaluationFooterBar.module.scss";
import { EvaluationFooterBarProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import AutoSaveIndicatorBadge from "@/shared/components/primitives/badge/AutoSaveIndicatorBadge";
import { useAutoSave } from "@/app/contexts/local/response-form/AutoSaveContext";

const EvaluationFooterBar: React.FC<EvaluationFooterBarProps> = ({
  evaluatorName,
  evaluatorAvatarUrl,
  evaluatorRoleLabel,
  onFinalize,
  progress,
  isSubmitting = false,
  disabled = false,
}) => {
  const { isEnabled: isAutoSaveEnabled, status, lastSavedAt } = useAutoSave();

  const hasProgress = !!progress && progress.total > 0;
  const percent = hasProgress ? Math.round((progress.answered / progress.total) * 100) : 0;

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
            {evaluatorName}{" "}
            <span className={styles.identityRole}>· {evaluatorRoleLabel}</span>
          </span>
        </div>
      </div>

      {(hasProgress || isAutoSaveEnabled) && (
        <div className={styles.status}>
          {isAutoSaveEnabled &&
            (status === "idle" ? (
              <span className={styles.saveIdle}>
                {lastSavedAt ? `Salvo às ${lastSavedAt}` : "Salvamento automático"}
              </span>
            ) : (
              <AutoSaveIndicatorBadge status={status} lastSavedAt={lastSavedAt} compact />
            ))}
          {hasProgress && (
            <div className={styles.progress}>
              <span className={styles.progressText}>
                {progress.answered} de {progress.total} {progress.onlyRequired ? "obrigatórias" : "respondidas"}
              </span>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <div className={styles.progressFill} style={{ width: `${percent}%` }} />
              </div>
            </div>
          )}
        </div>
      )}

      <div className={styles.actions}>
        <Button
          className={styles.finalizeButton}
          scheme="primary"
          variant="filled"
          size="md"
          leftIcon={LuFlag}
          onClick={onFinalize}
          loading={isSubmitting}
          disabled={disabled}
        >
          Concluir avaliação
        </Button>
      </div>
    </footer>
  );
};

export default EvaluationFooterBar;
