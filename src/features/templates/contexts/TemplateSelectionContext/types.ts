import { ReactNode } from "react";
import { SelectionState } from "@/shared/types/ui/selection.types";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

export type TemplateBulkIntent = "archive" | "delete";

export interface TemplateSelectionContextValue {
  disciplines: SelectionState<string>;
  forms: SelectionState<string>;
  reports: SelectionState<string>;
  // deriva de pendingIntent !== null — true assim que o usuário aciona
  // "Arquivar Templates"/"Excluir Templates" no dropdown do toolbar.
  selectionMode: boolean;
  pendingIntent: TemplateBulkIntent | null;
  startBulkIntent: (intent: TemplateBulkIntent) => void;
  cancelBulkIntent: () => void;
  getSelection: (tab: TemplatesTabType) => SelectionState<string>;
  countsByType: Record<TemplatesTabType, number>;
}

export interface TemplateSelectionProviderProps {
  children: ReactNode;
}
