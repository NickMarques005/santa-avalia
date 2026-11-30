import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuAsterisk, LuCloudAlert, LuCloudUpload, LuFlag, LuListChecks, LuSave, LuUserRound } from "react-icons/lu";
import styles from "./EvaluationFooterBar.module.scss";
import { EvaluationFooterBarProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoPopover from "@/shared/components/overlay/popover/InfoPopover";
import { useAutoSave } from "@/app/contexts/local/response-form/AutoSaveContext";

type FooterPopover = "identity" | "save" | "progress";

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
  const [openPopover, setOpenPopover] = useState<FooterPopover | null>(null);
  const identityRef = useRef<HTMLButtonElement>(null);
  const saveRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLButtonElement>(null);

  const toggle = (key: FooterPopover) => setOpenPopover((current) => (current === key ? null : key));
  const close = () => setOpenPopover(null);

  // Um único espaço de salvamento: muda só ícone, cor e texto (sem badge) — a largura quase não varia, então a linha do
  // footer não "respira" a cada autosave. Erro também vira toast (AutoSaveProvider), por ser o caso de perder resposta.
  const save =
    status === "saving"
      ? {
          icon: LuCloudUpload,
          text: "Salvando…",
          tone: styles.saveSaving,
          scheme: "info" as const,
          detail: "Enviando suas últimas respostas. Pode continuar respondendo normalmente.",
        }
      : status === "error"
        ? {
            icon: LuCloudAlert,
            text: "Erro ao salvar",
            tone: styles.saveError,
            scheme: "danger" as const,
            detail:
              "Não conseguimos salvar suas últimas respostas. Verifique a conexão; tentaremos de novo na próxima alteração.",
          }
        : {
            icon: LuSave,
            text: lastSavedAt ? `Salvo às ${lastSavedAt}` : "Salvamento automático",
            tone: undefined,
            scheme: "success" as const,
            detail: lastSavedAt
              ? `Tudo salvo. Último salvamento às ${lastSavedAt}; cada alteração é salva automaticamente.`
              : "Suas respostas são salvas automaticamente a cada alteração.",
          };

  const hasProgress = !!progress && progress.total > 0;
  const percent = hasProgress ? Math.round((progress.answered / progress.total) * 100) : 0;
  const progressNoun = progress?.onlyRequired ? "obrigatórias" : "respondidas";
  const ProgressIcon = progress?.onlyRequired ? LuAsterisk : LuListChecks;
  const remaining = hasProgress ? progress.total - progress.answered : 0;

  return (
    <footer className={styles.footer}>
      <button
        ref={identityRef}
        type="button"
        className={clsx(styles.identity, styles.trigger)}
        onClick={() => toggle("identity")}
        aria-haspopup="dialog"
        aria-expanded={openPopover === "identity"}
        aria-label={`Avaliando como ${evaluatorName}`}
      >
        <span className={styles.avatar}>
          {evaluatorAvatarUrl ? (
            <img src={evaluatorAvatarUrl} alt="" />
          ) : (
            <span>{evaluatorName.charAt(0).toUpperCase()}</span>
          )}
        </span>
        <span className={styles.identityText}>
          <span className={styles.identityHint}>Você está avaliando como</span>
          <span className={styles.identityName}>
            {evaluatorName}{" "}
            <span className={styles.identityRole}>· {evaluatorRoleLabel}</span>
          </span>
        </span>
      </button>

      {(hasProgress || isAutoSaveEnabled) && (
        <div className={styles.status}>
          {isAutoSaveEnabled && (
            <button
              ref={saveRef}
              type="button"
              className={clsx(styles.save, styles.trigger, save.tone)}
              onClick={() => toggle("save")}
              aria-haspopup="dialog"
              aria-expanded={openPopover === "save"}
            >
              <span className={styles.iconWrap} aria-hidden="true">
                <save.icon size={14} className={status === "saving" ? styles.pulsing : undefined} />
              </span>
              <span className={styles.saveText} role="status" aria-live="polite">
                {save.text}
              </span>
            </button>
          )}
          {hasProgress && (
            <button
              ref={progressRef}
              type="button"
              className={clsx(styles.progressTrigger, styles.trigger)}
              onClick={() => toggle("progress")}
              aria-haspopup="dialog"
              aria-expanded={openPopover === "progress"}
              aria-label={`${progress.answered} de ${progress.total} ${progressNoun}`}
            >
              <span className={clsx(styles.iconWrap, styles.progressIcon)} aria-hidden="true">
                <ProgressIcon size={14} />
              </span>
              <span className={styles.progress}>
                <span className={styles.progressText}>
                  {progress.answered} de {progress.total}
                  <span className={styles.progressLabel}> {progressNoun}</span>
                </span>
                <span
                  className={styles.progressTrack}
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <span className={styles.progressFill} style={{ width: `${percent}%` }} />
                </span>
              </span>
            </button>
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
          Concluir<span className={styles.finalizeExtra}> avaliação</span>
        </Button>
      </div>

      <InfoPopover
        isOpen={openPopover === "identity"}
        onClose={close}
        triggerRef={identityRef}
        icon={LuUserRound}
        scheme="neutral"
        title="Você está avaliando como"
        description={
          <>
            <strong>{evaluatorName}</strong> · {evaluatorRoleLabel}
          </>
        }
        placement="top-start"
      />
      <InfoPopover
        isOpen={openPopover === "save"}
        onClose={close}
        triggerRef={saveRef}
        icon={save.icon}
        scheme={save.scheme}
        title={save.text}
        description={save.detail}
      />
      {hasProgress && (
        <InfoPopover
          isOpen={openPopover === "progress"}
          onClose={close}
          triggerRef={progressRef}
          icon={ProgressIcon}
          scheme={remaining === 0 ? "success" : "info"}
          title={progress.onlyRequired ? "Questões obrigatórias" : "Questões respondidas"}
          description={
            <>
              {progress.answered} de {progress.total}{" "}
              {progress.onlyRequired ? "obrigatórias respondidas" : "questões respondidas"} ({percent}%).{" "}
              {remaining === 0 ? "Tudo respondido." : `Falta${remaining > 1 ? "m" : ""} ${remaining}.`}
            </>
          }
        />
      )}
    </footer>
  );
};

export default EvaluationFooterBar;
