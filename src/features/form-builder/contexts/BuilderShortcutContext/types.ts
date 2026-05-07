import { ReactNode } from "react";
import { BuilderShortcutCategory, BuilderShortcutHandler } from "../../types/builder-shortcut.types";
import { ShortcutKey } from "@/shared/types/bind-input/shortcut.types";

export interface BuilderShortcutContextValue {
  // Registro de shortcuts
  registerShortcut: (shortcut: BuilderShortcutHandler) => void;
  unregisterShortcut: (keys: ShortcutKey[]) => void;

  // Estado
  isEnabled: boolean;
  enableShortcuts: () => void;
  disableShortcuts: () => void;

  // Helpers
  getShortcutsByCategory: (
    category: BuilderShortcutCategory
  ) => BuilderShortcutHandler[];
  getAllShortcuts: () => BuilderShortcutHandler[];
}

export interface BuilderShortcutProviderProps {
  children: ReactNode;
  enabled?: boolean;
}
