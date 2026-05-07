import { useCallback, useMemo } from "react";
import type { PrintDocumentType } from "@/shared/types/print/print.types";
import { usePrint } from "@/app/contexts/global/feature/PrintContext";

export interface PrintOptionsPanelState {
  isOpen: boolean;
  documentType: PrintDocumentType | null;
  open: (type: PrintDocumentType) => void;
  close: () => void;
  toggle: (type?: PrintDocumentType | undefined) => void;
}

// Hook para gerenciar comportamento do painel de opções de impressão
export const usePrintOptionsPanelBehavior = (): PrintOptionsPanelState => {
  const {
    state,
    openPrintPanel: openPanel,
    closePrintPanel: closePanel,
  } = usePrint();

  const openPrintPanel = useCallback(
    (type: PrintDocumentType) => {
      console.log(`🖨️ Abrindo painel de impressão: ${type}`);
      openPanel(type);
    },
    [openPanel]
  );

  const closePrintPanel = useCallback(() => {
    console.log("🖨️ Fechando painel de impressão");
    closePanel();
  }, [closePanel]);

  const togglePrintPanel = useCallback(
    (type?: PrintDocumentType) => {
      if (state.isPanelOpen) {
        closePrintPanel();
      } else if (type) {
        openPrintPanel(type);
      }
    },
    [state.isPanelOpen, openPrintPanel, closePrintPanel]
  );

  const printOptionsPanel: PrintOptionsPanelState = useMemo<PrintOptionsPanelState>(() => {
    return {
      isOpen: state.isPanelOpen,
      documentType: state.documentType,
      open: openPanel,
      close: closePanel,
      toggle: togglePrintPanel,
    };
  }, [state.isPanelOpen, openPanel, closePanel, togglePrintPanel, state.documentType]);

  return printOptionsPanel;
};
