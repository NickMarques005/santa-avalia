import React, { useState, useCallback } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import PrintOptionsHeader from "./components/PrintOptionsHeader";
import PrintOptionsContent from "./components/PrintOptionsContent";
import PrintOptionsFooter from "./components/PrintOptionsFooter";
import { useFormPrintingHandling } from "@/features/form-builder/hooks/main-menu/useFormPrintingHandling";
import { usePrint } from "@/app/contexts/global/feature/PrintContext";
import { FormPrintOptions } from "@/features/form/types/form-print.types";
import styles from "./PrintOptionsFloatingPanel.module.scss";
import { PrintOptionsFloatingPanelProps } from "./types";

const PrintOptionsFloatingPanel: React.FC<PrintOptionsFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const { formOptions, updateFormOptions, state } = usePrint();
  const { executeFormPrint, previewForm, canPrint, isPreparingPrint, isPrinting } =
    useFormPrintingHandling();

  const [localOptions, setLocalOptions] = useState<FormPrintOptions>(formOptions);

  const handleOptionChange = useCallback(
    <K extends keyof FormPrintOptions>(key: K, value: FormPrintOptions[K]) => {
      const newOptions = { ...localOptions, [key]: value };
      setLocalOptions(newOptions);
      updateFormOptions({ [key]: value });
    },
    [localOptions, updateFormOptions]
  );

  const handlePreview = useCallback(async () => {
    try {
      await previewForm(localOptions);
    } catch (error) {
      console.error("Erro ao abrir preview:", error);
    }
  }, [localOptions, previewForm]);

  const handlePrint = useCallback(async () => {
    try {
      await executeFormPrint(localOptions);
      onClose();
    } catch (error) {
      console.error("Erro ao imprimir:", error);
    }
  }, [localOptions, executeFormPrint, onClose]);

  const isLoading = isPreparingPrint || isPrinting;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      hasOverlay={true}
      overlayDismissible={!isLoading}
      contentClassName={styles.printPanelContent}
    >
      <div className={styles.container}>
        <PrintOptionsHeader
          documentType={state.documentType || "form"}
          onClose={onClose}
          closeDisabled={isLoading}
        />

        <PrintOptionsContent
          options={localOptions}
          onOptionChange={handleOptionChange}
          error={state.error}
        />

        <PrintOptionsFooter
          onCancel={onClose}
          onPreview={handlePreview}
          onPrint={handlePrint}
          canPrint={canPrint}
          isLoading={isLoading}
          isPrinting={isPrinting}
        />
      </div>
    </BaseFloatingPanel>
  );
};

export default PrintOptionsFloatingPanel;