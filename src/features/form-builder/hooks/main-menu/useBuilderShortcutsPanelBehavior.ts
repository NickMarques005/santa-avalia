import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useBuilderShortcutsPanelBehavior = () => {
  const shortcutsPanel = useGenericToggle(false, "shortcuts-panel");
  const shortcutsTutorial = useGenericToggle(false, "shortcuts-tutorial");

  const openShortcutsPanel = useCallback(() => {
    console.log("Abrindo painel de atalhos");
    shortcutsPanel.open();
  }, [shortcutsPanel]);

  const closeShortcutsPanel = useCallback(() => {
    console.log("Fechando painel de atalhos");
    shortcutsPanel.close();
  }, [shortcutsPanel]);

  const toggleShortcutsPanel = useCallback(() => {
    console.log("Alternando painel de atalhos");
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