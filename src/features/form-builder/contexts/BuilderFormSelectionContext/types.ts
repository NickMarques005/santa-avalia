import { GoogleAuthState } from "@/features/google-forms/types/google-auth.types";
import { FormSelectionTabType } from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";
import { BuilderEventFolder } from "@/shared/types/features/builder/form-builder-import.types";
import { ImportableFormItem } from "@/shared/types/features/form/form.item.types";

// Estado de seleção de formulários
export interface FormSelectionState {
  selectedFormIds: Set<string>;
  toggleForm: (formId: string) => void;
  selectAll: (formIds: string[]) => void;
  clearAll: () => void;
  isSelected: (formId: string) => boolean;
}

// Estado do painel de seleção
export interface FormSelectionPanelState {
  isOpen: boolean;
  activeTab: FormSelectionTabType;
  searchQuery: string;
}

// Estado global do contexto de seleção
export interface BuilderFormSelectionState {
  // Painel
  panel: FormSelectionPanelState;

  // Dados disponíveis
  recentForms: ImportableFormItem[];
  eventFolders: BuilderEventFolder[];
  isLoadingForms: boolean;
  isInsertingForms: boolean;

  // Seleção
  selection: FormSelectionState;

  // Google OAuth
  googleAuth: GoogleAuthState;
  isAuthenticating: boolean;
  loadingGoogleForms: boolean;
}

// Ações disponíveis para seleção de formulários
export interface BuilderFormSelectionActions {
  // Painel
  openPanel: () => void;
  closePanel: () => void;
  setActiveTab: (tab: FormSelectionTabType) => void;
  setSearchQuery: (query: string) => void;

  // Dados
  fetchRecentForms: () => Promise<void>;
  fetchEventFolders: () => Promise<void>;

  // Google OAuth
  authenticateWithGoogle: () => Promise<boolean>;
  fetchMoreGoogleForms: () => Promise<void>;
  disconnectGoogle: () => void;

  // Confirmação (insere forms selecionados)
  confirmSelection: () => Promise<void>;
}

export interface BuilderFormSelectionContextValue {
  state: BuilderFormSelectionState;
  actions: BuilderFormSelectionActions;
}

export interface BuilderFormSelectionProviderProps {
  children: React.ReactNode;
}
