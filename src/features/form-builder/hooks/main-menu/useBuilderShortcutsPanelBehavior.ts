import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useBuilderShortcutsPanelBehavior = () => {
  const shortcutsPanel = useGenericToggle(false, "shortcuts-panel");
  const shortcutsTutorial = useGenericToggle(false, "shortcuts-tutorial");

  const openShortcutsPanel = useCallback(() => {
    shortcutsPanel.open();
  }, [shortcutsPanel]);

  const closeShortcutsPanel = useCallback(() => {
    shortcutsPanel.close();
  }, [shortcutsPanel]);

  const toggleShortcutsPanel = useCallback(() => {
    shortcutsPanel.toggle();
  }, [shortcutsPanel]);

  return {
    shortcutsPanel,
    shortcutsTutorial,
    openShortcutsPanel,
    closeShortcutsPanel,
    toggleShortcutsPanel,
  };
};