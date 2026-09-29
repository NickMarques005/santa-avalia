import React from "react";
import { LuCalendarClock, LuFileText } from "react-icons/lu";
import styles from "./ReportPanelFooter.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";

interface ReportPanelFooterProps {
  persist: boolean;
  onPersistChange: (persist: boolean) => void;
  // Modo restrito do avaliador (RDN §5.1): sempre efêmero, sem agendar.
  restricted: boolean;
  onSchedule: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
  // Configuração incompleta — trava "Gerar" e "Agendar".
  validationMessage: string | null;
  // Gate de status do evento (RDN §5.2) — trava só "Gerar"; agendar continua.
  generateBlockedReason: string | null;
}

const ReportPanelFooter: React.FC<ReportPanelFooterProps> = ({
  persist,
  onPersistChange,
  restricted,
  onSchedule,
  onGenerate,
  isGenerating,
  validationMessage,
  generateBlockedReason,
}) => {
  const message = validationMessage ?? generateBlockedReason;

  return (
    <footer className={styles.footer}>
      {message && (
        <div role="status">
          <HintMessage variant="warning">{message}</HintMessage>
        </div>
      )}

      <div className={styles.row}>
        {restricted ? (
          <div className={styles.persistText}>
            <span className={styles.persistTitle}>Relatório efêmero</span>
            <span className={styles.persistHint}>O link de download vale por 1 hora.</span>
          </div>
        ) : (
          <label className={styles.persist}>
            <MuiSwitchButton
              checked={persist}
              onChange={(_, checked) => onPersistChange(checked)}
              size="small"
              disabled={isGenerating}
              aria-label="Salvar na biblioteca"
            />
            <span className={styles.persistText}>
              <span className={styles.persistTitle}>Salvar na biblioteca</span>
              <span className={styles.persistHint}>
                {persist
                  ? "Deixe disponível para uso futuro."
                  : "Sem salvar, o link de download vale por 1 hora."}
              </span>
            </span>
          </label>
        )}

        <div className={styles.actions}>
          {!restricted && (
            <Button
              scheme="neutral"
              variant="outline"
              leftIcon={LuCalendarClock}
              disabled={Boolean(validationMessage) || isGenerating}
              onClick={onSchedule}
            >
              Agendar
            </Button>
          )}
          <Button
            scheme="primary"
            variant="filled"
            leftIcon={LuFileText}
            loading={isGenerating}
            loadingText="Enviando..."
            disabled={Boolean(message)}
            onClick={onGenerate}
          >
            Gerar relatório
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default ReportPanelFooter;
