import React, { useState } from "react";
import { LuDownload, LuPalette } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import ExportThemeSelector from "../../../export/components/ExportThemeSelector";
import type { ChooseExportThemeFloatingPanelProps } from "./types";
import styles from "./ChooseExportThemeFloatingPanel.module.scss";
import { XlsxThemeId } from "@/shared/lib/export/types";

const ChooseExportThemeFloatingPanel: React.FC<
  ChooseExportThemeFloatingPanelProps
> = ({
  isOpen,
  onClose,
  onConfirm,
  isExporting = false,
  initialTheme = "none",
}) => {
  const [selected, setSelected] = useState<XlsxThemeId>(initialTheme);

  const handleConfirm = () => {
    onConfirm(selected);
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isExporting ? undefined : onClose}
      size="sm"
      hasOverlay
      overlayDismissible={!isExporting}
    >
      <FloatingPanelHeader
        title="Exportar planilha"
        subtitle="Escolha o tema visual da tabela"
        icon={LuPalette}
        onClose={onClose}
        actionsDisabled={isExporting}
      />

      <FloatingPanelContent>
        <div className={styles.body}>
          <ExportThemeSelector value={selected} onChange={(theme) => setSelected(theme ?? "none")} disabled={isExporting} />
        </div>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          onClick={onClose}
          disabled={isExporting}
          size="md"
          radius="pill"
          scheme="neutral"
          variant="outline"
        >
          Cancelar
        </Button>
        <Button
          type="button"
          onClick={handleConfirm}
          loading={isExporting}
          loadingText="Exportando..."
          size="md"
          radius="pill"
          scheme="primary"
          variant="filled"
          leftIcon={LuDownload}
        >
          Exportar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default ChooseExportThemeFloatingPanel;
