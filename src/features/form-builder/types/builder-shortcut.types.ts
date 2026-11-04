import { Shortcut, ShortcutKey } from "@/shared/types/bind-input/shortcut.types";

export type BuilderShortcutCategory =
  | "navigation"
  | "file-commands"
  | "menus"
  | "form-actions"
  | "media-alignment"
  | "editing";

export type PreventDefaultMode = "always" | "never" | "auto";

export interface BuilderShortcutGroup {
  category: BuilderShortcutCategory;
  categoryLabel: string;
  shortcuts: Shortcut[];
}

export interface BuilderShortcutsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onStartTutorial: () => void;
}

export interface BuilderShortcutHandler {
  keys: ShortcutKey[];
  handler: (event: KeyboardEvent) => void;
  category: BuilderShortcutCategory;
  enabled?: boolean;
  preventDefault?: boolean;
}