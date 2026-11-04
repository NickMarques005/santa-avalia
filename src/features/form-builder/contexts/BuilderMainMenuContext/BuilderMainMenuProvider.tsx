import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { FormBuilderActionType } from "@/features/form-builder/types/form-builder-actions.types";

// Importar todos os hooks de funcionalidades
import { useFormRemovalHandling } from "../../hooks/main-menu/useFormRemovalHandling";
import { useFormRemovalModalBehavior } from "../../hooks/main-menu/useFormRemovalModalBehavior";
import { useFormArchiveHandling } from "../../hooks/main-menu/useFormArchiveHandling";
import { useFormArchiveModalBehavior } from "../../hooks/main-menu/useFormArchiveModalBehavior";
import { useBuilderShortcutsPanelBehavior } from "../../hooks/main-menu/useBuilderShortcutsPanelBehavior";
import { useShareFormViewLinkPanelBehavior } from "../../hooks/main-menu/useShareFormViewLinkPanelBehavior";
import { useVersionsPanelBehavior } from "../../hooks/main-menu/useVersionsPanelBehavior";
import { useExportPanelBehavior } from "../../hooks/main-menu/useExportPanelBehavior";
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
    const { openScoringManagementPanel, openWeightsOverviewPanel } = useBuilderScoring();

    // Lógica de Remoção
    const { executeFormRemoval, cancelFormRemoval } = useFormRemovalHandling();

    const { openConfirmRemovalModal, isModalOpen: isRemovalModalOpen } = useFormRemovalModalBehavior({
        formId: currentForm?.id,
        formTitle: currentForm?.title,
        onConfirmRemoval: executeFormRemoval,
        onCancelRemoval: cancelFormRemoval,
    });

    // Lógica de Arquivamento — só faz sentido pra forms `type:"single"`
    // (form de projeto não tem "dono" individual pra arquivar sozinho, ver
    // formBuilderActionDropdown.options.ts)
    const { executeFormArchival, cancelFormArchival } = useFormArchiveHandling();

    const { openConfirmArchivalModal, isModalOpen: isArchivalModalOpen } = useFormArchiveModalBehavior({
        formId: currentForm?.id,
        formTitle: currentForm?.title,
        onConfirmArchival: executeFormArchival,
        onCancelArchival: cancelFormArchival,
    });

    // Lógica de Painéis
    const { shortcutsPanel, shortcutsTutorial, openShortcutsPanel, closeShortcutsPanel } =
        useBuilderShortcutsPanelBehavior();

    const { shareLinkPanel, openShareLinkPanel, closeShareLinkPanel } =
        useShareFormViewLinkPanelBehavior();

    const { versionsPanel, openVersionsPanel, closeVersionsPanel } =
        useVersionsPanelBehavior();

    const { exportPanel, openExportPanel, closeExportPanel } =
        useExportPanelBehavior();

    const { formCopyPanel, openConfigFormCopy, closeConfigFormCopy } =
        useFormCopyPanelBehavior();

    // Funcionalidades
    const { prepareFormForPrint, canPrint, isPreparingPrint, isPrinting } =
        useFormPrintingHandling();
    const { makeFormCopy, validateCopyTitle, isCopying } = useFormCopyCreationHandling();
    const { publishPanel, publishedFormPanel, openPublishFormPanel, publishCurrentForm,
        closePublishFormPanel, openPublishedFormPanel, closePublishedFormPanel,
        unpublishCurrentForm, isPublishing, isUnpublishing } =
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
        if (currentForm?.status === "published") {
            openPublishedFormPanel();
        } else {
            openPublishFormPanel();
        }
    }, [currentForm?.status, openPublishFormPanel, openPublishedFormPanel]);

    const handleMakeCopy = useCallback(() => {
        openConfigFormCopy();
    }, [openConfigFormCopy]);

    const handleMoveToTrash = useCallback(() => {
        openConfirmRemovalModal();
    }, [openConfirmRemovalModal]);

    const handleArchiveForm = useCallback(() => {
        openConfirmArchivalModal();
    }, [openConfirmArchivalModal]);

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
                case "archive":
                    handleArchiveForm();
                    break;
                case "print":
                    handlePrint();
                    break;
                case "scoring":
                    openScoringManagementPanel();
                    break;
                case "weights-overview":
                    openWeightsOverviewPanel();
                    break;
                case "shortcuts":
                    handleKeyboardShortcuts();
                    break;
                case "share-link":
                    openShareLinkPanel();
                    break;
                case "versions":
                    openVersionsPanel();
                    break;
                case "export":
                    openExportPanel();
                    break;
                case "theme":
                    handleCustomizeTheme();
                    break;
                case "preview":
                    handlePreview();
                    break;
                default:
                    console.warn(`Ação não reconhecida: ${action}`);
            }
        },
        [
            handleMakeCopy,
            handleMoveToTrash,
            handleArchiveForm,
            handlePrint,
            handleKeyboardShortcuts,
            openScoringManagementPanel,
            openWeightsOverviewPanel,
            openShareLinkPanel,
            openVersionsPanel,
            openExportPanel,
            handleCustomizeTheme,
            handlePreview,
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
            handleArchiveForm,
            handlePrint,
            handleKeyboardShortcuts,
            handleSaveForm,
            handleActionSelect,

            // Painéis
            shortcutsPanel,
            shortcutsTutorial,
            formCopyPanel,
            publishPanel,
            publishedFormPanel,
            shareLinkPanel,
            versionsPanel,
            exportPanel,

            // Funções de controle de painéis
            openShortcutsPanel,
            closeShortcutsPanel,
            openConfigFormCopy,
            closeConfigFormCopy,
            openPublishFormPanel,
            closePublishFormPanel,
            openPublishedFormPanel,
            closePublishedFormPanel,
            openShareLinkPanel,
            closeShareLinkPanel,
            openVersionsPanel,
            closeVersionsPanel,
            openExportPanel,
            closeExportPanel,

            // Funções de API
            publishCurrentForm,
            unpublishCurrentForm,
            makeFormCopy,
            prepareFormForPrint, // ATUALIZADO: nova função de preparação
            validateCopyTitle,
            executeFormRemoval,
            executeFormArchival,

            // Estados
            isCopying,
            isPublishing,
            isUnpublishing,
            isSaving: isSavingStore,
            isThemeSidebarOpen,
            isRemovalModalOpen,
            isArchivalModalOpen,
            isPrintingForm: isPreparingPrint || isPrinting, // NOVO: estado de impressão
            canPrintForm: canPrint, // NOVO: pode imprimir?
        }),
        [
            handleCustomizeTheme,
            handlePreview,
            handlePublish,
            handleMakeCopy,
            handleMoveToTrash,
            handleArchiveForm,
            handlePrint,
            handleKeyboardShortcuts,
            handleSaveForm,
            handleActionSelect,
            shortcutsPanel,
            shortcutsTutorial,
            formCopyPanel,
            publishPanel,
            publishedFormPanel,
            shareLinkPanel,
            versionsPanel,
            exportPanel,
            openShortcutsPanel,
            closeShortcutsPanel,
            openConfigFormCopy,
            closeConfigFormCopy,
            openPublishFormPanel,
            closePublishFormPanel,
            openPublishedFormPanel,
            closePublishedFormPanel,
            openShareLinkPanel,
            closeShareLinkPanel,
            openVersionsPanel,
            closeVersionsPanel,
            openExportPanel,
            closeExportPanel,
            publishCurrentForm,
            unpublishCurrentForm,
            makeFormCopy,
            prepareFormForPrint,
            validateCopyTitle,
            executeFormRemoval,
            executeFormArchival,
            isPublishing,
            isUnpublishing,
            isCopying,
            isSavingStore,
            isThemeSidebarOpen,
            isRemovalModalOpen,
            isArchivalModalOpen,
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