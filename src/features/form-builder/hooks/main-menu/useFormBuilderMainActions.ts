import { useCallback } from "react";
import { FormBuilderActionType } from "@/shared/types/features/builder/form-builder-actions.types";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useFormRemovalModalBehavior } from "./useFormRemovalModalBehavior";
import { useFormRemovalHandling } from "./useFormRemovalHandling";
import { useBuilderShortcutsPanelBehavior } from "./useBuilderShortcutsPanelBehavior";
import { useFormCopyPanelBehavior } from "./useFormCopyPanelBehavior";
import { useFormPrintingHandling } from "./useFormPrintingHandling";
import { useFormCopyCreationHandling } from "./useFormCopyCreationHandling";
import { useFormPublishingHandling } from "./useFormPublishingHandling";

export const useFormBuilderMainActions = () => {
  // contextos
  const { currentForm } = useCurrentBuildForm();
  const { toggleThemeSidebar } = useFormBuilderTheme();

  // Hooks de remoção
  const { executeFormRemoval, cancelFormRemoval } = useFormRemovalHandling();

  const { openConfirmRemovalModal } = useFormRemovalModalBehavior({
    formId: currentForm?.id,
    formTitle: currentForm?.title,
    onConfirmRemoval: executeFormRemoval,
    onCancelRemoval: cancelFormRemoval,
  });

  // Hooks de painéis
  const { shortcutsPanel, openShortcutsPanel } =
    useBuilderShortcutsPanelBehavior();

  const { formCopyPanel, openConfigFormCopy } = useFormCopyPanelBehavior();

  // Hooks de funcionalidades
  const { printNewForm } = useFormPrintingHandling();
  const { makeFormCopy, isCopying } = useFormCopyCreationHandling();
  const { publishPanel, openPublishFormPanel, publishCurrentForm } =
    useFormPublishingHandling();

  // Ações principais
  const handleCustomizeTheme = useCallback(() => {
    toggleThemeSidebar();
  }, [toggleThemeSidebar]);

  const handlePreview = useCallback(() => {
    console.log("👁️ Abrindo preview do formulário");
    // TODO: Implementar preview
  }, []);

  const handlePublish = useCallback(() => {
    openPublishFormPanel();
  }, [openPublishFormPanel]);

  const handleMakeCopy = useCallback(() => {
    openConfigFormCopy();
  }, [openConfigFormCopy]);

  const handleMoveToTrash = useCallback(() => {
    openConfirmRemovalModal();
  }, [openConfirmRemovalModal]);

  const handlePrint = useCallback(() => {
    printNewForm();
  }, [printNewForm]);

  const handleKeyboardShortcuts = useCallback(() => {
    openShortcutsPanel();
  }, [openShortcutsPanel]);

  const handleActionSelect = useCallback(
    (action: FormBuilderActionType) => {
      switch (action) {
        case "copy":
          handleMakeCopy();
          break;
        case "trash":
          handleMoveToTrash();
          break;
        case "print":
          handlePrint();
          break;
        case "shortcuts":
          handleKeyboardShortcuts();
          break;
        default:
          console.warn(`⚠️ Ação não reconhecida: ${action}`);
      }
    },
    [handleMakeCopy, handleMoveToTrash, handlePrint, handleKeyboardShortcuts]
  );

  return {
    // Ações principais
    handleCustomizeTheme,
    handlePreview,
    handlePublish,
    handleMakeCopy,
    handleMoveToTrash,
    handlePrint,
    handleKeyboardShortcuts,
    handleActionSelect,

    // Painéis
    shortcutsPanel,
    formCopyPanel,
    publishPanel,

    // Funções de API
    publishCurrentForm,
    makeFormCopy,
    printNewForm,

    // Estados
    isCopying,
  };
};
