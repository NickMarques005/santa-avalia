import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useExportPanelBehavior = () => {
  const exportPanel = useGenericToggle(false, "export-panel");

  const openExportPanel = useCallback(() => {
    exportPanel.open();
  }, [exportPanel]);

  const closeExportPanel = useCallback(() => {
    exportPanel.close();
  }, [exportPanel]);

  return { exportPanel, openExportPanel, closeExportPanel };
};
