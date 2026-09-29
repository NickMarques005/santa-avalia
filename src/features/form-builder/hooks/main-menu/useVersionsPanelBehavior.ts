import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useVersionsPanelBehavior = () => {
  const versionsPanel = useGenericToggle(false, "versions-panel");

  const openVersionsPanel = useCallback(() => {
    versionsPanel.open();
  }, [versionsPanel]);

  const closeVersionsPanel = useCallback(() => {
    versionsPanel.close();
  }, [versionsPanel]);

  return { versionsPanel, openVersionsPanel, closeVersionsPanel };
};
