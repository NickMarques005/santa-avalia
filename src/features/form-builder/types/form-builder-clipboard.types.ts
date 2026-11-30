import type { IconType } from "react-icons";
import { ActionDropdownOption } from "../../../shared/types/components/dropdown.types";
import { FormContent } from "../../form/types/form-content.types";
import { FormSection } from "../../form/types/form.types";
import { SelectedBuilderItem } from "./form-builder-selection.types";
export interface ClipboardItem {
  id: string;
  type: "section" | "question" | "title-description" | "image" | "video";
  data: FormSection | FormContent;
  originalSectionId?: string;
}

// Clipboard Menu:

// Tipos de ações disponíveis no menu
// Tipos de ações disponíveis no menu
export type ClipboardMenuActionType = "copy" // Copiar
| "cut" // Recortar
| "paste" // Colar
| "paste_above" // Colar acima
| "paste_below" // Colar abaixo
| "paste_section_start" // Colar no início da seção
| "paste_section_end" // Colar no final da seção
| "paste_first_section" // Colar na primeira seção
| "paste_last_section" // Colar na última seção
| "paste_new_section" // Colar em uma nova seção
| "duplicate" // Duplicar
| "delete" // Deletar
| "add_section" // Adicionar seção
| "add_question" // Adicionar questão
| "add_title_description" // Adicionar título/descrição
| "add_image" // Adicionar imagem
| "add_video" // Adicionar vídeo
| "select_all" // Selecionar tudo
| "deselect_all" // Desselecionar tudo
| "select_section_to_move_item" // Selecionar seção para mover item
| "move_to_selected_section" // Mover para seção selecionada
| "open_submenu_move_to_section"; // Abrir submenu de mover para seção

// Tipos de contexto onde o menu pode aparecer
export type ClipboardMenuContextType = "canvas" // Área vazia do builder
| "section" // Seção
| "content" // Conteúdo (question, title-description, image)
| "multiple_selection"; // Múltiplos itens selecionados

// Tipo de item no clipboard
export type ClipboardItemType = "section" | "content";

// Interface para ação do menu
export interface ClipboardMenuAction {
  id: ClipboardMenuActionType;
  label: string;
  icon?: IconType;
  shortcut?: string;
  disabled?: boolean;
  hidden?: boolean;
  dangerous?: boolean;
  separator?: boolean;
  submenu?: ClipboardMenuAction[];
}

// Posição do menu na tela
export interface ClipboardMenuPosition {
  x: number;
  y: number;
}

// Target do menu (item onde o usuário clicou com botão direito)
export interface ClipboardMenuTarget {
  item: SelectedBuilderItem | null;
  contextType: ClipboardMenuContextType;
  isTargetSelected: boolean;
}

// Estado do Clipboard Menu
export interface ClipboardMenuState {
  isOpen: boolean;
  position: ClipboardMenuPosition | null;
  target: ClipboardMenuTarget | null;
  actions: ActionDropdownOption<ClipboardMenuActionType>[];
}

// Metadata para ação de mover para seção
export interface MoveToSectionMetadata {
  targetSectionId: string;
}