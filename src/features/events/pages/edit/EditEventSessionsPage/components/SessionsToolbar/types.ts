export interface SessionsToolbarProps {
  isEditMode: boolean;
  // Evento já começou: sem designar projetos/formulários (só dados básicos das sessões).
  structureLocked?: boolean;
  onToggleEditMode: () => void;
  onOpenSidebar: () => void;
  onOpenSettings: () => void;
}
