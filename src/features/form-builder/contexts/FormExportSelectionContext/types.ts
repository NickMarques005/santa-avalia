import { FormSelectionState } from "@/features/form-builder/contexts/BuilderFormSelectionContext/types";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import { BuilderEventFolder } from "@/features/form-builder/types/form-builder-import.types";
import { ImportableFormItem } from "@/features/form/types/form.item.types";

// Estado do painel de seleção
export interface FormExportPanelState {
  isOpen: boolean;
  activeTab: FormSelectionTabType;
  searchQuery: string;
}

// Estado global do contexto de seleção pra exportação em lote — mesma forma
// de `BuilderFormSelectionState` (import), mas sem os campos de Google
// Picker/OAuth de descoberta: aqui a origem é sempre "meus formulários", o
// destino (CSV/XLSX/Google Forms) é escolhido depois no rodapé
// (`ExportDestinationStep`), fora deste contexto.
export interface FormExportSelectionState {
  panel: FormExportPanelState;

  recentForms: ImportableFormItem[];
  eventFolders: BuilderEventFolder[];
  isLoadingForms: boolean;

  hasMoreRecentForms: boolean;
  isLoadingMoreRecentForms: boolean;
  hasMoreEventFolders: boolean;
  isLoadingMoreEventFolders: boolean;

  // Reaproveita o mesmo shape de seleção do painel de importação
  // (`useFormSelectionBehavior`) — genérico o bastante pra servir aqui.
  selection: FormSelectionState;
}

export interface FormExportSelectionActions {
  openPanel: () => void;
  closePanel: () => void;
  setActiveTab: (tab: FormSelectionTabType) => void;
  setSearchQuery: (query: string) => void;

  fetchNextRecentFormsPage: () => void;
  fetchNextEventFoldersPage: () => void;
}

export interface FormExportSelectionContextValue {
  state: FormExportSelectionState;
  actions: FormExportSelectionActions;
}

export interface FormExportSelectionProviderProps {
  children: React.ReactNode;
}
