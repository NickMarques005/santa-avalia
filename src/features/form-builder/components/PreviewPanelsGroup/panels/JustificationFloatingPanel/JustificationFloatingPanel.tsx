import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect, useState } from "react";
import clsx from "clsx";
import styles from "./JustificationFloatingPanel.module.scss";
import { JustificationFloatingPanelProps } from "./types";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import CustomTextAreaField from "@/shared/components/controls/textarea/CustomTextAreaField";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { GrSend } from "react-icons/gr";
import { TbMessage } from "react-icons/tb";

const JustificationFloatingPanel: React.FC<JustificationFloatingPanelProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  scoreResult,
  themeColor = "blue",
}) => {
  const [justification, setJustification] = useState("");
  const [error, setError] = useState("");

  // Limpa o estado quando o modal fecha completamente
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setJustification("");
        setError("");
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    // Validação
    if (!justification.trim()) {
      setError("Por favor, forneça uma justificativa");
      return;
    }
    if (justification.trim().length < 20) {
      setError("A justificativa deve ter no mínimo 20 caracteres");
      return;
    }

    // Limpa erro e submete
    setError("");
    onSubmit(justification.trim());
  };

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  const difference = scoreResult?.averageScore
    ? scoreResult.finalScore - scoreResult.averageScore
    : 0;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="sm"
      className={styles.panel}
      contentClassName={clsx(
        styles.panelContent,
        themeColor && `theme-${themeColor}`,
      )}
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title="Nota abaixo da média"
          subtitle="Justificativa obrigatória para continuar"
          onClose={handleClose}
          badge={{
            label: "Diferença:",
            value: `${formatPoints(difference)} pontos`,
          }}
          actionsDisabled={isLoading}
        />

        {/* Score Info Banner */}
        <div className={clsx(styles.scoreInfo, "theme-warning-subtle")}>
          <div className={styles.scoreRow}>
            <span className={styles.scoreLabel}>Sua nota:</span>
            <span className={styles.scoreValue}>
              {scoreResult ? formatPoints(scoreResult.finalScore) : "-"}
            </span>
          </div>
          <div className={styles.scoreRow}>
            <span className={styles.scoreLabel}>Média esperada:</span>
            <span className={styles.scoreValue}>
              {scoreResult?.averageScore !== undefined
                ? formatPoints(scoreResult.averageScore)
                : "-"}
            </span>
          </div>
        </div>

        <FloatingPanelContent>
          <CustomTextAreaField
            id="justification"
            label="Por que a nota ficou abaixo da média?"
            labelIcon={TbMessage}
            labelIconSize={16}
            required
            value={justification}
            onChange={(e) => {
              setJustification(e.target.value);
              if (error) setError("");
            }}
            placeholder="Explique os motivos que levaram a esta avaliação..."
            disabled={isLoading}
            rows={8}
            maxLength={1000}
            showCharCount
            errorMessage={error}
            textareaClassName={clsx("theme-input-border", "theme-input-focus")}
            charCountClassName="theme-text-muted"
          />
        </FloatingPanelContent>

        <FloatingPanelFooter alignment="right">
          <Button
            scheme="neutral"
            variant="ghost"
            onClick={handleClose}
            disabled={isLoading}
            size="md"
            radius="pill"
            className="theme-secondary-btn"
          >
            Cancelar
          </Button>

          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={GrSend}
            onClick={handleSubmit}
            loading={isLoading}
            loadingText="Enviando..."
            size="md"
            radius="pill"
            className="theme-primary-btn"
          >
            Enviar mesmo assim
          </Button>
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default JustificationFloatingPanel;
