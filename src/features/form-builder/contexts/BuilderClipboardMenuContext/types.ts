import { ClipboardMenuActionType, ClipboardMenuPosition, ClipboardMenuState, ClipboardMenuTarget } from "@/shared/types/features/builder/form-builder-clipboard.types";
import { FormContentType } from "@/shared/types/features/form/form-content.types";
import { MoveToSectionHookReturn } from "../../hooks/builder-item/useMoveToSection";

export interface BuilderClipboardMenuContextValue {
  // Estado
  state: ClipboardMenuState;

  // Refs para controle externo
  refs: {
    menuRef: React.RefObject<HTMLDivElement | null>;
    moveToSectionPanelRef: React.RefObject<HTMLDivElement | null>;
  };

  // Move to Section
  moveToSectionBehavior: MoveToSectionHookReturn;

  // Controle do menu
  openMenu: (
    position: ClipboardMenuPosition,
    target: ClipboardMenuTarget
  ) => void;
  closeMenu: () => void;

  // Execução de ações
  executeAction: (
    actionId: ClipboardMenuActionType,
    metadata?: Record<string, unknown>
  ) => void;

  // Handlers auxiliares
  handleCanvasContextMenu: (e: React.MouseEvent) => void;
  handleSectionContextMenu: (
    e: React.MouseEvent,
    sectionId: string
  ) => void;
  handleContentContextMenu: (
    e: React.MouseEvent,
    sectionId: string,
    contentId: string,
    contentType: FormContentType
  ) => void;
}

export interface BuilderClipboardMenuProviderProps {
  children: React.ReactNode;
}