import { useEffect } from "react";
import { useBuilderShortcuts } from "../../contexts/BuilderShortcutContext/useBuilderShortcuts";
import { BuilderShortcutHandler } from "../../types/builder-shortcut.types";

/**
 * Hook para registrar shortcuts automaticamente
 * Remove automaticamente quando o componente desmonta
 */
export const useRegisterShortcuts = (shortcuts: BuilderShortcutHandler[]) => {
  const { registerShortcut, unregisterShortcut } = useBuilderShortcuts();

  useEffect(() => {
    // Registra todos os shortcuts
    shortcuts.forEach((shortcut) => {
      registerShortcut(shortcut);
    });

    // Cleanup: remove todos os shortcuts
    return () => {
      shortcuts.forEach((shortcut) => {
        unregisterShortcut(shortcut.keys);
      });
    };
  }, [shortcuts, registerShortcut, unregisterShortcut]);
};