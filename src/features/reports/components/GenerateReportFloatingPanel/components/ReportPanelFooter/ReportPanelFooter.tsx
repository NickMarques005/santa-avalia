import React from "react";
import { LuBookmarkPlus, LuCalendarClock, LuEye, LuFileText } from "react-icons/lu";
import styles from "./ReportPanelFooter.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { REPORT_TITLE_MAX_LENGTH } from "../../hooks/useGenerateReportForm";

interface ReportPanelFooterProps {
  // Nome do relatório — vazio usa o padrão (mostrado de placeholder).
  title: string;
  onTitleChange: (title: string) => void;
  titlePlaceholder: string;
  persist: boolean;
  onPersistChange: (persist: boolean) => void;
  // Modo restrito do avaliador (RDN §5.1): sempre efêmero, sem agendar.
  restricted: boolean;
  // Ausente = sem "Agendar" (evento já terminado: é só gerar).
  onSchedule?: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
  // Configuração incompleta — trava "Gerar" e "Agendar".
  validationMessage: string | null;
  // Gate de status do evento (RDN §5.2) — trava só "Gerar"; agendar continua.
  generateBlockedReason: string | null;
  // Aviso verde quando está tudo certo (página `/criar`); o painel não passa.
  readyMessage?: string;
  // Abre a prévia num painel — só a página `/criar` passa (o painel já mostra a prévia ao lado).
  onPreview?: () => void;
  // Guarda a configuração atual como template de relatório (ausente = sem o botão).
  onSaveAsTemplate?: () => void;
}

const ReportPanelFooter: React.FC<ReportPanelFooterProps> = ({
  title,
  onTitleChange,
  titlePlaceholder,
  persist,
  onPersistChange,
  restricted,
  onSchedule,
  onGenerate,
  isGenerating,
  validationMessage,
  generateBlockedReason,
  readyMessage,
  onPreview,
  onSaveAsTemplate,
}) => {
  const message = validationMessage ?? generateBlockedReason;

  const moreActions: ActionDropdownOption[] = [];
  if (onPreview) {
    moreActions.push({ value: "preview", label: "Ver prévia", icon: LuEye, onClick: onPreview });
  }
  if (!restricted && onSaveAsTemplate) {
    moreActions.push({
      value: "save-template",
      label: "Salvar como template",
      icon: LuBookmarkPlus,
      disabled: isGenerating,
      onClick: onSaveAsTemplate,
    });
  }
  if (!restricted && onSchedule) {
    moreActions.push({
      value: "schedule",
      label: "Agendar",
      icon: LuCalendarClock,
      disabled: Boolean(validationMessage) || isGenerating,
      onClick: onSchedule,
    });
  }

  return (
    <footer className={styles.footer}>
      {message && (
        <div role="status">
          <HintMessage dismissible={false} variant="warning">{message}</HintMessage>
        </div>
      )}
      {!message && readyMessage && (
        <div role="status">
          <HintMessage dismissible={false} variant="success">{readyMessage}</HintMessage>
        </div>
      )}

      <label className={styles.titleField}>
        <span className={styles.persistTitle}>Nome do relatório</span>
        <input
          type="text"
          className={styles.titleInput}
          value={title}
          maxLength={REPORT_TITLE_MAX_LENGTH}
          placeholder={titlePlaceholder}
          disabled={isGenerating}
          onChange={(e) => onTitleChange(e.target.value)}
        />
        <span className={styles.persistHint}>
          Opcional. Se já existir um relatório com o mesmo nome neste evento, ele ganha (2), (3)…
        </span>
      </label>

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
          {moreActions.length > 0 && (
            <ActionDropdown
              label="Mais ações"
              buttonVariant="outline"
              buttonScheme="neutral"
              actions={moreActions}
              ariaLabel="Mais ações do relatório"
            />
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
