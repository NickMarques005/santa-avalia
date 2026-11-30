import { FormWithSections } from "../../../../shared/types/form-builder/form-builder-import.types";
import {
  FlatMappedForm,
  MappedFormImportableItem,
} from "../../types/builder-form-mapping.types";

// Estado de seleção de itens dos formulários
export interface FormItemsSelectionState {
  selectedItemIds: Set<string>;
  toggleItem: (itemId: string) => void;
  handleSelectAllFromForm: (formId: string) => void;
  handleSelectAllFromSection: (sectionId: string, formId: string) => void;
  clearAllSelections: () => void;
  isSelected: (itemId: string) => boolean;
  getSelectedItems: () => MappedFormImportableItem[];
}

// Estado do sidebar de importação
export interface ImportQuestionsSidebarState {
  isOpen: boolean;
}

// Estado global do contexto de importação
export interface BuilderImportQuestionsState {
  // Sidebar
  sidebar: ImportQuestionsSidebarState;

  // Formulários carregados
  formsToImport: FormWithSections[];

  // Mapeamento flat dos formulários
  flatMappedForms: FlatMappedForm[];
  allMappedItems: MappedFormImportableItem[];

  // Status de importação
  isImporting: boolean;

  // Seleção de itens
  selection: FormItemsSelectionState;
}

// Ações disponíveis para importação de questões
export interface BuilderImportQuestionsActions {
  // Sidebar
  openSidebar: () => void;
  closeSidebar: () => void;

  // Importação
  executeImport: () => Promise<void>;
}

export interface BuilderImportQuestionsContextValue {
  state: BuilderImportQuestionsState;
  actions: BuilderImportQuestionsActions;
}

export interface BuilderImportQuestionsProviderProps {
  children: React.ReactNode;
}
