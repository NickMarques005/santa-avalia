import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { FormBuilderClipboardContext } from "./FormBuilderClipboardContext";
import type {
    FormBuilderClipboardContextValue,
    FormBuilderClipboardProviderProps,
} from "./types";

const FormBuilderClipboardProvider: React.FC<
    FormBuilderClipboardProviderProps
> = ({ children }) => {
    // Estados
    const items = useFormBuilderStore((s) => s.clipboard.items);
    const operation = useFormBuilderStore((s) => s.clipboard.operation);

    // Ações básicas
    const copyItemsToClipboardStore = useFormBuilderStore((s) => s.copyItemsToClipboard);
    const cutItemsToClipboardStore = useFormBuilderStore((s) => s.cutItemsToClipboard);
    const clearClipboardStore = useFormBuilderStore((s) => s.clearClipboard);

    // Actions - Edit
    const copyStore = useFormBuilderStore((s) => s.copy);
    const cutStore = useFormBuilderStore((s) => s.cut);
    const pasteStore = useFormBuilderStore((s) => s.paste);

    // Queries
    const hasClipboardContentStore = useFormBuilderStore((s) => s.hasClipboardContent);
    const canPasteStore = useFormBuilderStore((s) => s.canPaste);
    const canPasteIntoSectionStore = useFormBuilderStore((s) => s.canPasteIntoSection);
    const canPasteAsNewSectionStore = useFormBuilderStore((s) => s.canPasteAsNewSection);
    const getClipboardOperationStore = useFormBuilderStore((s) => s.getClipboardOperation);
    const getClipboardItemsStore = useFormBuilderStore((s) => s.getClipboardItems);
    const getClipboardItemCountStore = useFormBuilderStore((s) => s.getClipboardItemCount);

    // Novas queries para cut
    const isItemBeingCutStore = useFormBuilderStore((s) => s.isItemBeingCut);
    const getCutItemIdsStore = useFormBuilderStore((s) => s.getCutItemIds);

    // `items`/`operation` entram nas deps porque as funções do store (refs
    // estáveis do Zustand) nunca mudam de identidade — sem isso o useMemo
    // congela no valor calculado no primeiro render (clipboard sempre vazio)
    // e nunca mais recalcula, quebrando o Ctrl+V permanentemente.
    const hasContent = useMemo(
        () => hasClipboardContentStore(),
        [hasClipboardContentStore, items]
    );
    const canPaste = useMemo(
        () => canPasteStore(),
        [canPasteStore, items]
    );
    const canPasteAsNewSection = useMemo(
        () => canPasteAsNewSectionStore(),
        [canPasteAsNewSectionStore, items]
    );
    const itemCount = items.length;

    const cutItemIds = useMemo(() => getCutItemIdsStore(), [getCutItemIdsStore]);

    // Operações de Copiar/Colar (high-level)
    const copy = useCallback(() => {
        copyStore();
    }, [copyStore]);

    const cut = useCallback(() => {
        cutStore();
    }, [cutStore]);

    // Operações de Copiar/Recortar
    const copyItems = useCallback(
        (itemIds: string[], sectionId?: string) => {
            copyItemsToClipboardStore(itemIds, sectionId);
        },
        [copyItemsToClipboardStore]
    );

    const cutItems = useCallback(
        (itemIds: string[], sectionId?: string) => {
            cutItemsToClipboardStore(itemIds, sectionId);
        },
        [cutItemsToClipboardStore]
    );

    // Operações de Colar
    const paste = useCallback(
        (targetSectionId?: string, position: "end" | "start" = "end") => {
            pasteStore(targetSectionId, position);
        },
        [pasteStore]
    );

    const pasteIntoSection = useCallback(
        (targetSectionId: string) => {
            pasteStore(targetSectionId, "end");
        },
        [pasteStore]
    );

    const pasteAsNewSection = useCallback(() => {
        if (!canPasteAsNewSection) {
            console.warn("Não é possível colar como nova seção");
            return;
        }
        pasteStore(undefined, "end");
    }, [pasteStore, canPasteAsNewSection]);

    // Gerenciamento de Clipboard
    const clearClipboard = useCallback(() => {
        clearClipboardStore();
    }, [clearClipboardStore]);

    // Queries
    const canPasteIntoSection = useCallback(
        (targetSectionId: string) => {
            return canPasteIntoSectionStore(targetSectionId);
        },
        [canPasteIntoSectionStore]
    );

    const getClipboardOperation = useCallback(() => {
        return getClipboardOperationStore();
    }, [getClipboardOperationStore]);

    const getClipboardItems = useCallback(() => {
        return getClipboardItemsStore();
    }, [getClipboardItemsStore]);

    const getClipboardItemCount = useCallback(() => {
        return getClipboardItemCountStore();
    }, [getClipboardItemCountStore]);

    // Novas queries para cut
    const isItemBeingCut = useCallback(
        (itemId: string) => {
            return isItemBeingCutStore(itemId);
        },
        [isItemBeingCutStore]
    );

    const getCutItemIds = useCallback(() => {
        return getCutItemIdsStore();
    }, [getCutItemIdsStore]);

    const contextValue: FormBuilderClipboardContextValue = useMemo(
        () => ({
            // Estados
            items,
            operation,
            itemCount,
            cutItemIds,

            // Operações de Copiar/Recortar
            copy,
            cut,
            copyItems,
            cutItems,

            // Operações de Colar
            paste,
            pasteIntoSection,
            pasteAsNewSection,

            // Gerenciamento do Clipboard
            clearClipboard,

            // Queries
            hasContent,
            canPaste,
            canPasteIntoSection,
            canPasteAsNewSection,
            isItemBeingCut,
            getCutItemIds,

            // Info
            getClipboardOperation,
            getClipboardItems,
            getClipboardItemCount,
        }),
        [
            items,
            operation,
            itemCount,
            cutItemIds,
            copy,
            cut,
            copyItems,
            cutItems,
            paste,
            pasteIntoSection,
            pasteAsNewSection,
            clearClipboard,
            hasContent,
            canPaste,
            canPasteIntoSection,
            canPasteAsNewSection,
            isItemBeingCut,
            getCutItemIds,
            getClipboardOperation,
            getClipboardItems,
            getClipboardItemCount,
        ]
    );

    return (
        <FormBuilderClipboardContext.Provider value={contextValue}>
            {children}
        </FormBuilderClipboardContext.Provider>
    );
};

export default FormBuilderClipboardProvider;