import { ClipboardItem } from "@/shared/types/features/builder/form-builder-clipboard.types";

export interface FormBuilderClipboardContextValue {
  // Estados
  items: ClipboardItem[];
  operation: "copy" | "cut" | null;
  itemCount: number;
  cutItemIds: string[];

  // Operações Copiar/Recortar
  copy: () => void;
  cut: () => void;
  copyItems: (itemIds: string[], sectionId?: string) => void;
  cutItems: (itemIds: string[], sectionId?: string) => void;

  // Operações de Colar
  paste: (targetSectionId?: string, position?: "end" | "start") => void;
  pasteIntoSection: (targetSectionId: string) => void;
  pasteAsNewSection: () => void;

  // Gerenciamento do clipboard
  clearClipboard: () => void;

  // Queries
  hasContent: boolean;
  canPaste: boolean;
  canPasteIntoSection: (targetSectionId: string) => boolean;
  canPasteAsNewSection: boolean;
  isItemBeingCut: (itemId: string) => boolean;
  getCutItemIds: () => string[];

  // Info
  getClipboardOperation: () => "copy" | "cut" | null;
  getClipboardItems: () => ClipboardItem[];
  getClipboardItemCount: () => number;
}

export interface FormBuilderClipboardProviderProps {
  children: React.ReactNode;
}
