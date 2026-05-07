import { ReactNode } from "react";
import { MappedBuilderItem } from "../../types/builder-drag.types";

export interface FormBuilderMappingContextValue {
  // Mapeamento completo
  allMappedBuilderItems: MappedBuilderItem[];

  // Helpers de navegação
  getNextItem: (currentId: string) => MappedBuilderItem | null;
  getPreviousItem: (currentId: string) => MappedBuilderItem | null;
  getFirstItem: () => MappedBuilderItem | null;
  getLastItem: () => MappedBuilderItem | null;

  // Helpers de busca
  findItemByCompositeId: (compositeId: string) => MappedBuilderItem | null;
  findItemIndex: (compositeId: string) => number;

  // IDs compostos para DnD
  allBuilderItemIds: string[];
}

export interface BuilderFormMappingProviderProps {
  children: ReactNode;
}