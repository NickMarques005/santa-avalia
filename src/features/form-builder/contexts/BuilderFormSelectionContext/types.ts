import { GoogleAuthState } from "@/features/google-forms/types/google-auth.types";
import { PickedGoogleForm } from "@/features/google-forms/types/google-picker.types";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import { BuilderEventFolder, FormSelectionOrigin } from "@/features/form-builder/types/form-builder-import.types";
import { ImportableFormItem } from "@/features/form/types/form.item.types";

// Estado de seleção de formulários
export interface FormSelectionState {
  selectedFormIds: Map<string, FormSelectionOrigin>;
  toggleForm: (formId: string, origin?: FormSelectionOrigin) => void;
  selectAll: (formIds: string[], origin?: FormSelectionOrigin) => void;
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

  // Form atualmente aberto no Form Builder — nunca deve aparecer como opção de importação
  currentFormId: string | null;

  // Dados disponíveis
  recentForms: ImportableFormItem[];
  eventFolders: BuilderEventFolder[];
  isLoadingForms: boolean;
  isInsertingForms: boolean;

  // Paginação server-side (GET forms/importable-recent / forms/importable-events)
  hasMoreRecentForms: boolean;
  isLoadingMoreRecentForms: boolean;
  hasMoreEventFolders: boolean;
  isLoadingMoreEventFolders: boolean;

  // Seleção
  selection: FormSelectionState;

  // Google OAuth + Picker (descoberta via Picker)
  googleAuth: GoogleAuthState;
  isAuthenticating: boolean;
  isGooglePickerBusy: boolean;
  pickedGoogleForms: PickedGoogleForm[];
}

// Ações disponíveis para seleção de formulários
export interface BuilderFormSelectionActions {
  // Painel
  openPanel: () => void;
  closePanel: () => void;
  setActiveTab: (tab: FormSelectionTabType) => void;
  setSearchQuery: (query: string) => void;

  // Dados — paginação server-side
  fetchNextRecentFormsPage: () => void;
  fetchNextEventFoldersPage: () => void;

  // Google OAuth + Picker
  openGooglePicker: () => Promise<void>;
  pasteGoogleFormLink: (urlOrId: string) => Promise<void>;
  removePickedGoogleForm: (id: string) => void;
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
