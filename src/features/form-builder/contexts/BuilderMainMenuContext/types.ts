import { ReactNode } from "react";
import { FormBuilderActionType } from "@/shared/types/features/builder/form-builder-actions.types";

export interface BuilderMainMenuContextValue {
  // Ações principais
  handleCustomizeTheme: () => void;
  handlePreview: () => void;
  handlePublish: () => void;
  handleMakeCopy: () => void;
  handleMoveToTrash: () => void;
  handlePrint: () => void; // Prepara e abre painel de opções
  handleKeyboardShortcuts: () => void;
  handleSaveForm: () => Promise<void>;
  handleActionSelect: (action: FormBuilderActionType) => void;

  // Painéis
  shortcutsPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  formCopyPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  publishPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  // Funções de controle e painéis
  openShortcutsPanel: () => void;
  closeShortcutsPanel: () => void;
  openConfigFormCopy: () => void;
  closeConfigFormCopy: () => void;
  openPublishFormPanel: () => void;
  closePublishFormPanel: () => void;

  // Ações de api
  publishCurrentForm: (
    formId: string,
    options?: {
      isPublic?: boolean;
      requiresAuth?: boolean;
      expirationDate?: Date;
    }
  ) => Promise<void>;

  makeFormCopy: (formId: string, copyTitle: string) => Promise<void>;

  prepareFormForPrint: () => void; // prepara e abre painel de opções

  validateCopyTitle: (title: string) => boolean;

  executeFormRemoval: (formId: string) => Promise<void>;

  // Estados
  isCopying: boolean;           // copiando
  isPublishing: boolean;        // publicando
  isSaving: boolean;            // salvando
  isThemeSidebarOpen: boolean;  // verifica se o sidebar do tema está aberto
  isRemovalModalOpen: boolean;  // verifica se o modal de remoção está aberto
  isPrintingForm: boolean;      // preparando ou imprimindo
  canPrintForm: boolean;        // verifica se pode imprimir
}

export interface BuilderMainMenuProviderProps {
  children: ReactNode;
}
