import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { FormBuilderEditSelectionContext } from "./FormBuilderEditSelectionContext";
import type {
    FormBuilderEditSelectionContextValue,
    FormBuilderEditSelectionProviderProps,
} from "./types";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";

const FormBuilderEditSelectionProvider: React.FC<
    FormBuilderEditSelectionProviderProps
> = ({ children }) => {

    // State
    const selectedItems = useFormBuilderStore((s) => s.editSelection.selectedItems);
    const mode = useFormBuilderStore((s) => s.editSelection.mode);
    const lastSelectedId = useFormBuilderStore((s) => s.editSelection.lastSelectedId);
    const anchorId = useFormBuilderStore((s) => s.editSelection.anchorId);

    // Actions
    const selectEditItemStore = useFormBuilderStore((s) => s.selectEditItem);
    const addToEditSelectionStore = useFormBuilderStore((s) => s.addToEditSelection);
    const removeFromEditSelectionStore = useFormBuilderStore((s) => s.removeFromEditSelection);
    const toggleEditSelectionStore = useFormBuilderStore((s) => s.toggleEditSelection);
    const selectEditRangeStore = useFormBuilderStore((s) => s.selectEditRange);
    const clearEditSelectionStore = useFormBuilderStore((s) => s.clearEditSelection);
    const selectAllForEditStore = useFormBuilderStore((s) => s.selectAllForEdit);
    const setEditSelectionStore = useFormBuilderStore((s) => s.setEditSelection);
    const isEditSelectedStore = useFormBuilderStore((s) => s.isEditSelected);
    const getEditSelectedCountStore = useFormBuilderStore((s) => s.getEditSelectedCount);
    const getEditSelectedItemsStore = useFormBuilderStore((s) => s.getEditSelectedItems);
    const canSelectMultipleForEditStore = useFormBuilderStore((s) => s.canSelectMultipleForEdit);
    const setEditSelectionModeStore = useFormBuilderStore((s) => s.setEditSelectionMode);

    const selectEditItem = useCallback(
        (item: SelectedBuilderItem) => {
            selectEditItemStore(item);
        },
        [selectEditItemStore]
    );

    const addToEditSelection = useCallback(
        (item: SelectedBuilderItem) => {
            addToEditSelectionStore(item);
        },
        [addToEditSelectionStore]
    );

    const removeFromEditSelection = useCallback(
        (itemId: string) => {
            removeFromEditSelectionStore(itemId);
        },
        [removeFromEditSelectionStore]
    );

    const toggleEditSelection = useCallback(
        (item: SelectedBuilderItem) => {
            toggleEditSelectionStore(item);
        },
        [toggleEditSelectionStore]
    );

    const selectEditRange = useCallback(
        (targetItem: SelectedBuilderItem) => {
            selectEditRangeStore(targetItem);
        },
        [selectEditRangeStore]
    );

    const clearEditSelection = useCallback(() => {
        clearEditSelectionStore();
    }, [clearEditSelectionStore]);

    const selectAllForEdit = useCallback(
        (sectionId?: string) => {
            selectAllForEditStore(sectionId);
        },
        [selectAllForEditStore]
    );

    const selectAllInSection = useCallback(
        (sectionId: string) => {
            selectAllForEditStore(sectionId);
        },
        [selectAllForEditStore]
    );

    const setEditSelection = useCallback(
        (items: SelectedBuilderItem[]) => {
            setEditSelectionStore(items);
        },
        [setEditSelectionStore]
    );

    const isEditSelected = useCallback(
        (itemId: string) => {
            return isEditSelectedStore(itemId);
        },
        [isEditSelectedStore]
    );

    const getEditSelectedCount = useCallback(() => {
        return getEditSelectedCountStore();
    }, [getEditSelectedCountStore]);

    const getEditSelectedItems = useCallback(() => {
        return getEditSelectedItemsStore();
    }, [getEditSelectedItemsStore]);

    const canSelectMultiple = useCallback(() => {
        return canSelectMultipleForEditStore();
    }, [canSelectMultipleForEditStore]);

    const setEditSelectionMode = useCallback(
        (newMode: "single" | "multiple") => {
            setEditSelectionModeStore(newMode);
        },
        [setEditSelectionModeStore]
    );

    const contextValue: FormBuilderEditSelectionContextValue = useMemo(
        () => ({
            // State
            selectedItems,
            mode,
            lastSelectedId,
            anchorId,

            // Selection operations
            selectEditItem,
            addToEditSelection,
            removeFromEditSelection,
            toggleEditSelection,
            selectEditRange,
            clearEditSelection,

            // Select all
            selectAllForEdit,
            selectAllInSection,
            setEditSelection,

            // Queries
            isEditSelected,
            getEditSelectedCount,
            getEditSelectedItems,
            canSelectMultiple,

            // Mode control
            setEditSelectionMode,
        }),
        [
            selectedItems,
            mode,
            lastSelectedId,
            anchorId,
            selectEditItem,
            addToEditSelection,
            removeFromEditSelection,
            toggleEditSelection,
            selectEditRange,
            clearEditSelection,
            selectAllForEdit,
            selectAllInSection,
            setEditSelection,
            isEditSelected,
            getEditSelectedCount,
            getEditSelectedItems,
            canSelectMultiple,
            setEditSelectionMode,
        ]
    );

    return (
        <FormBuilderEditSelectionContext.Provider value={contextValue}>
            {children}
        </FormBuilderEditSelectionContext.Provider>
    );
};

export default FormBuilderEditSelectionProvider;