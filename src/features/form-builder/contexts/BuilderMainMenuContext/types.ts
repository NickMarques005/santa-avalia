import { ReactNode } from "react";
import { FormBuilderActionType } from "@/features/form-builder/types/form-builder-actions.types";
import type { ValidationResult } from "@/shared/lib/scoring/validation";

export interface BuilderMainMenuContextValue {
  // Ações principais
  handleCustomizeTheme: () => void;
  handlePreview: () => void;
  handlePublish: () => void;
  handleMakeCopy: () => void;
  handleMoveToTrash: () => void;
  handleArchiveForm: () => void;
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

  shortcutsTutorial: {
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

  publishedFormPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  shareLinkPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  versionsPanel: {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
  };

  exportPanel: {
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
  openPublishedFormPanel: () => void;
  closePublishedFormPanel: () => void;
  openShareLinkPanel: () => void;
  closeShareLinkPanel: () => void;
  openVersionsPanel: () => void;
  closeVersionsPanel: () => void;
  openExportPanel: () => void;
  closeExportPanel: () => void;

  // Ações de api
  // Retorna o resultado da validação (não lança) — só publica de fato se
  // `isValid`; painel exibe `errors`/`warnings` do retorno.
  publishCurrentForm: (formId: string) => Promise<ValidationResult>;

  // Lança em erro — o painel de form publicado decide como exibir a
  // mensagem de erro real de regra de negócio (ex.: 409 "vinculado a
  // projeto publicado").
  unpublishCurrentForm: (formId: string) => Promise<void>;

  makeFormCopy: (formId: string, copyTitle: string) => Promise<void>;

  prepareFormForPrint: () => void; // prepara e abre painel de opções

  validateCopyTitle: (title: string) => boolean;

  executeFormRemoval: (formId: string) => Promise<void>;
  executeFormArchival: (formId: string) => Promise<void>;

  // Estados
  isCopying: boolean;           // copiando
  isPublishing: boolean;        // publicando
  isUnpublishing: boolean;      // despublicando
  isSaving: boolean;            // salvando
  isThemeSidebarOpen: boolean;  // verifica se o sidebar do tema está aberto
  isRemovalModalOpen: boolean;  // verifica se o modal de remoção está aberto
  isArchivalModalOpen: boolean; // verifica se o modal de arquivamento está aberto
  isPrintingForm: boolean;      // preparando ou imprimindo
  canPrintForm: boolean;        // verifica se pode imprimir
}

export interface BuilderMainMenuProviderProps {
  children: ReactNode;
}
