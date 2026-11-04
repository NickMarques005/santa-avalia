import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LuUpload } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import GoogleFormsPickerView from "@/features/form-builder/components/BuilderPanelsGroup/panels/BuilderFormSelectionFloatingPanel/components/views/GoogleFormsView/GoogleFormsPickerView";
import { useGoogleFormsIntegration } from "@/features/form-builder/hooks/form-selection/useGoogleFormsIntegration";
import { importGoogleFormsAsDraftsApi } from "@/resources/api/services/forms/googleForms.api";
import type { GoogleFormImportDraftResult } from "@/features/google-forms/types/google-import.types";
import styles from "./GoogleFormsImportFloatingPanel.module.scss";

// Mesmo limite do backend (MAX_IMPORT_BATCH em googleFormsIntegration.controller.ts).
const MAX_IMPORT_BATCH = 10;

interface GoogleFormsImportFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDraft: (formId: string) => void;
}

interface InnerProps {
  onClose: () => void;
  onOpenDraft: (formId: string) => void;
}

const GoogleFormsImportInnerContent: React.FC<InnerProps> = ({ onClose, onOpenDraft }) => {
  const google = useGoogleFormsIntegration();
  const queryClient = useQueryClient();
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<GoogleFormImportDraftResult[] | null>(null);

  const selectedCount = google.pickedForms.length;
  const overLimit = selectedCount > MAX_IMPORT_BATCH;

  const handleImport = async () => {
    if (!google.googleAuth.accessToken) return;
    setError(null);
    setIsImporting(true);
    try {
      const res = await importGoogleFormsAsDraftsApi(
        google.pickedForms.map((form) => form.id),
        google.googleAuth.accessToken,
      );
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });

      // 1 form importado sem avisos — vai direto pro editor, sem tela extra.
      const [only] = res;
      if (res.length === 1 && only.success && only.formId && !only.warnings?.length) {
        onClose();
        onOpenDraft(only.formId);
        return;
      }
      setResults(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível importar os formulários.");
    } finally {
      setIsImporting(false);
    }
  };

  if (results) {
    return (
      <div className={styles.panelInner}>
        <FloatingPanelHeader
          title="Importação concluída"
          subtitle="Os formulários importados estão na sua lista de rascunhos"
          icon={LuUpload}
          onClose={onClose}
        />
        <FloatingPanelContent>
          <div className={styles.results}>
            {results.map((result) => (
              <div
                key={result.googleFormId}
                className={`${styles.resultItem} ${result.success ? "" : styles.resultItemError}`}
              >
                <div className={styles.resultHeader}>
                  <span className={styles.resultTitle}>{result.title}</span>
                  {result.success && result.formId ? (
                    <Button
                      scheme="neutral"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onClose();
                        onOpenDraft(result.formId as string);
                      }}
                    >
                      Abrir rascunho
                    </Button>
                  ) : null}
                </div>
                {!result.success && <span>{result.error}</span>}
                {result.warnings?.map((warning) => (
                  <span key={warning} className={styles.resultWarning}>
                    • {warning}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </FloatingPanelContent>
        <FloatingPanelFooter alignment="right">
          <Button onClick={onClose}>Concluir</Button>
        </FloatingPanelFooter>
      </div>
    );
  }

  return (
    <div className={styles.panelInner}>
      <FloatingPanelHeader
        title="Importar do Google Forms"
        subtitle="Cada formulário selecionado vira um rascunho na sua biblioteca"
        icon={LuUpload}
        onClose={onClose}
      />
      <FloatingPanelContent>
        <GoogleFormsPickerView
          isAuthenticated={google.googleAuth.isAuthenticated}
          isAuthenticating={google.isAuthenticating}
          isPickerBusy={google.isGooglePickerBusy || isImporting}
          pickedForms={google.pickedForms}
          onConnect={google.connectAndPick}
          onPickMore={google.connectAndPick}
          onPasteLink={google.pasteLink}
          onRemove={google.removePicked}
          onDisconnect={google.disconnectGoogle}
        />
      </FloatingPanelContent>
      <FloatingPanelFooter alignment="between">
        <p className={overLimit || error ? styles.footerError : styles.selectionCount}>
          {error ??
            (overLimit
              ? `Importe no máximo ${MAX_IMPORT_BATCH} formulários por vez`
              : selectedCount > 0
                ? `${selectedCount} formulário${selectedCount > 1 ? "s" : ""} selecionado${selectedCount > 1 ? "s" : ""}`
                : "Selecione ao menos 1 formulário para importar")}
        </p>
        <Button
          leftIcon={LuUpload}
          onClick={handleImport}
          disabled={selectedCount === 0 || overLimit}
          loading={isImporting}
          loadingText="Importando..."
        >
          Importar
        </Button>
      </FloatingPanelFooter>
    </div>
  );
};

// Importar formulários do Google como rascunhos (overview do Form Builder) —
// diferente do painel de "Importar questões", que insere num form já aberto.
const GoogleFormsImportFloatingPanel: React.FC<GoogleFormsImportFloatingPanelProps> = ({
  isOpen,
  onClose,
  onOpenDraft,
}) => (
  <BaseFloatingPanel
    isOpen={isOpen}
    onClose={onClose}
    height="80vh"
    maxHeight="900px"
    minHeight="600px"
    size="md"
  >
    <GoogleFormsImportInnerContent onClose={onClose} onOpenDraft={onOpenDraft} />
  </BaseFloatingPanel>
);

export default GoogleFormsImportFloatingPanel;
