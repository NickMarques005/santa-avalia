import { ClipboardMenuActionType, ClipboardMenuPosition, ClipboardMenuState, ClipboardMenuTarget } from "@/features/form-builder/types/form-builder-clipboard.types";
import { FormContentType } from "@/features/form/types/form-content.types";
import { MoveToSectionHookReturn } from "../../hooks/builder-item/useMoveToSection";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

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

  // Variante "pura" de openMenu/executeAction — calcula a lista de ações e
  // executa uma ação para um target dado, sem nunca abrir/mexer no state do
  // menu flutuante (BuilderClipboardMenu). Usado pela toolbar de seleção
  // mobile, que mostra as mesmas ações num ActionDropdown ancorado a um
  // botão próprio em vez de um menu de contexto posicionado no toque.
  getActionsForTarget: (
    target: ClipboardMenuTarget
  ) => ActionDropdownOption<ClipboardMenuActionType>[];
  executeActionForTarget: (
    actionId: ClipboardMenuActionType,
    target: ClipboardMenuTarget
  ) => void;

  // Colar abaixo do item atualmente selecionado (ui.selectedItem) — usado
  // pelo atalho de teclado Ctrl+V, que não tem um target de menu de contexto
  pasteBelowSelection: () => void;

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