import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { FormBuilderActionType } from "@/shared/types/features/builder/form-builder-actions.types";

// Importar todos os hooks de funcionalidades
import { useFormRemovalHandling } from "../../hooks/main-menu/useFormRemovalHandling";
import { useFormRemovalModalBehavior } from "../../hooks/main-menu/useFormRemovalModalBehavior";
import { useBuilderShortcutsPanelBehavior } from "../../hooks/main-menu/useBuilderShortcutsPanelBehavior";
import { useFormCopyPanelBehavior } from "../../hooks/main-menu/useFormCopyPanelBehavior";
import { useFormPrintingHandling } from "../../hooks/main-menu/useFormPrintingHandling";
import { useFormCopyCreationHandling } from "../../hooks/main-menu/useFormCopyCreationHandling";
import { useFormPublishingHandling } from "../../hooks/main-menu/useFormPublishingHandling";

import { BuilderMainMenuContext } from "./BuilderMainMenuContext";
import { BuilderMainMenuContextValue, BuilderMainMenuProviderProps } from "./types";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { useBuilderScoring } from "../BuilderScoringContext";

/**
 * Provider do Contexto do Menu Principal do Form Builder
 * Agrupa todas as funcionalidades relacionadas ao menu principal
 * - Personalizar tema
 * - Visualizar formulário
 * - Publicar formulário
 * - Fazer uma cópia do formulário
 * - Mover formulário para a lixeira
 */
const BuilderMainMenuProvider: React.FC<BuilderMainMenuProviderProps> = ({ children }) => {
    const { currentForm } = useCurrentBuildForm();
    const { toggleThemeSidebar, isThemeSidebarOpen } = useFormBuilderTheme();
    const saveChanges = useFormBuilderStore((s) => s.saveChanges);
    const isSavingStore = useFormBuilderStore((s) => s.ui.isSaving);
    const { openFormPreviewInNewTab } = useFormBuilderNavigation();
    const { openScoringManagementPanel } = useBuilderScoring();

    // Lógica de Remoção
    const { executeFormRemoval, cancelFormRemoval } = useFormRemovalHandling();

    const { openConfirmRemovalModal, isModalOpen: isRemovalModalOpen } = useFormRemovalModalBehavior({
        formId: currentForm?.id,
        formTitle: currentForm?.title,
        onConfirmRemoval: executeFormRemoval,
        onCancelRemoval: cancelFormRemoval,
    });

    // Lógica de Painéis
    const { shortcutsPanel, openShortcutsPanel, closeShortcutsPanel } =
        useBuilderShortcutsPanelBehavior();

    const { formCopyPanel, openConfigFormCopy, closeConfigFormCopy } =
        useFormCopyPanelBehavior();

    // Funcionalidades
    const { prepareFormForPrint, canPrint, isPreparingPrint, isPrinting } =
        useFormPrintingHandling();
    const { makeFormCopy, validateCopyTitle, isCopying } = useFormCopyCreationHandling();
    const { publishPanel, openPublishFormPanel, publishCurrentForm,
        closePublishFormPanel, isPublishing } =
        useFormPublishingHandling();

    // Ações

    const handleCustomizeTheme = useCallback(() => {
        toggleThemeSidebar();
    }, [toggleThemeSidebar]);

    const handlePreview = useCallback(() => {
        if (!currentForm?.id) return;
        const formId: string = currentForm?.id;
        openFormPreviewInNewTab(formId);
    }, [currentForm?.id, openFormPreviewInNewTab]);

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
        console.log("Iniciando processo de impressão");
        if (!canPrint) {
            console.warn("Formulário não pode ser impresso (vazio ou inválido)");
            return;
        }
        prepareFormForPrint();
    }, [canPrint, prepareFormForPrint]);

    const handleKeyboardShortcuts = useCallback(() => {
        openShortcutsPanel();
    }, [openShortcutsPanel]);

    const handleSaveForm = useCallback(async () => {
        console.log("Salvando formulário manualmente");
        try {
            await saveChanges();
            console.log("Formulário salvo com sucesso");
        } catch (error) {
            console.error("Erro ao salvar formulário:", error);
            throw error;
        }
    }, [saveChanges]);

    // Handler de ações do dropdown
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
                case "scoring":
                    openScoringManagementPanel();
                    break;
                case "shortcuts":
                    handleKeyboardShortcuts();
                    break;
                default:
                    console.warn(`Ação não reconhecida: ${action}`);
            }
        },
        [
            handleMakeCopy,
            handleMoveToTrash,
            handlePrint,
            handleKeyboardShortcuts,
            openScoringManagementPanel
        ]
    );

    const value: BuilderMainMenuContextValue = useMemo(
        () => ({
            // Ações principais do menu
            handleCustomizeTheme,
            handlePreview,
            handlePublish,
            handleMakeCopy,
            handleMoveToTrash,
            handlePrint,
            handleKeyboardShortcuts,
            handleSaveForm,
            handleActionSelect,

            // Painéis
            shortcutsPanel,
            formCopyPanel,
            publishPanel,

            // Funções de controle de painéis
            openShortcutsPanel,
            closeShortcutsPanel,
            openConfigFormCopy,
            closeConfigFormCopy,
            openPublishFormPanel,
            closePublishFormPanel,

            // Funções de API
            publishCurrentForm,
            makeFormCopy,
            prepareFormForPrint, // ATUALIZADO: nova função de preparação
            validateCopyTitle,
            executeFormRemoval,

            // Estados
            isCopying,
            isPublishing,
            isSaving: isSavingStore,
            isThemeSidebarOpen,
            isRemovalModalOpen,
            isPrintingForm: isPreparingPrint || isPrinting, // NOVO: estado de impressão
            canPrintForm: canPrint, // NOVO: pode imprimir?
        }),
        [
            handleCustomizeTheme,
            handlePreview,
            handlePublish,
            handleMakeCopy,
            handleMoveToTrash,
            handlePrint,
            handleKeyboardShortcuts,
            handleSaveForm,
            handleActionSelect,
            shortcutsPanel,
            formCopyPanel,
            publishPanel,
            openShortcutsPanel,
            closeShortcutsPanel,
            openConfigFormCopy,
            closeConfigFormCopy,
            openPublishFormPanel,
            closePublishFormPanel,
            publishCurrentForm,
            makeFormCopy,
            prepareFormForPrint,
            validateCopyTitle,
            executeFormRemoval,
            isPublishing,
            isCopying,
            isSavingStore,
            isThemeSidebarOpen,
            isRemovalModalOpen,
            isPreparingPrint,
            isPrinting,
            canPrint,
        ]
    );

    return (
        <BuilderMainMenuContext.Provider value={value}>
            {children}
        </BuilderMainMenuContext.Provider>
    );
};

export default BuilderMainMenuProvider;