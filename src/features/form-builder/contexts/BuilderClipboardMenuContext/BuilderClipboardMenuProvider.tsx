import React, { useCallback, useMemo, useRef, useState } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderClipboardMenuContext } from "./BuilderClipboardMenuContext";
import type {
  BuilderClipboardMenuContextValue,
  BuilderClipboardMenuProviderProps,
} from "./types";
import {
  ClipboardMenuActionType,
  ClipboardMenuPosition,
  ClipboardMenuState,
  ClipboardMenuTarget,
} from "@/shared/types/features/builder/form-builder-clipboard.types";
import {
  buildClipboardMenuActions,
  determineContextType,
  getClipboardItemType,
} from "@/shared/constants/options/menu/builder/builderClipboardMenu.options";
import { FormContentType } from "@/shared/types/features/form/form-content.types";
import { useMoveToSection } from "../../hooks/builder-item/useMoveToSection";

// Estado inicial do clipboard menu
const initialState: ClipboardMenuState = {
  isOpen: false,
  position: null,
  target: null,
  actions: [],
};

const BuilderClipboardMenuProvider: React.FC<
  BuilderClipboardMenuProviderProps
> = ({ children }) => {
  const [state, setState] = useState<ClipboardMenuState>(initialState);

  // Refs compartilhadas
  const menuRef = useRef<HTMLDivElement>(null);
  const moveToSectionPanelRef = useRef<HTMLDivElement>(null);

  // Store
  const clipboardItems = useFormBuilderStore((s) => s.clipboard.items);
  const clipboardOperation = useFormBuilderStore((s) => s.clipboard.operation);
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const editSelectedItems = useFormBuilderStore(
    (s) => s.editSelection.selectedItems
  );
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);

  const getTotalItemsCount = useFormBuilderStore((s) => s.getTotalItemsCount);
  const getSectionsCount = useFormBuilderStore((s) => s.getSectionsCount);

  const copyAction = useFormBuilderStore((s) => s.copy);
  const cutAction = useFormBuilderStore((s) => s.cut);
  const pasteAction = useFormBuilderStore((s) => s.paste);
  const pasteBeforeItemAction = useFormBuilderStore(
    (s) => s.pasteBeforeItem
  );
  const pasteAfterItemAction = useFormBuilderStore((s) => s.pasteAfterItem);
  const pasteSectionsBeforeAction = useFormBuilderStore(
    (s) => s.pasteSectionsBefore
  );
  const pasteSectionsAfterAction = useFormBuilderStore(
    (s) => s.pasteSectionsAfter
  );
  const pasteContentsAction = useFormBuilderStore((s) => s.pasteContents);
  const removeClipboardSourceItems = useFormBuilderStore(
    (s) => s.removeClipboardSourceItems
  );
  const clearClipboard = useFormBuilderStore((s) => s.clearClipboard);
  const duplicateAction = useFormBuilderStore((s) => s.duplicate);
  const deleteSelectedAction = useFormBuilderStore((s) => s.deleteSelected);
  const selectAllAction = useFormBuilderStore((s) => s.selectAll);
  const deselectAllAction = useFormBuilderStore((s) => s.deselectAll);

  const addSection = useFormBuilderStore((s) => s.addSection);
  const addSectionAfter = useFormBuilderStore((s) => s.addSectionAfter);

  const addQuestion = useFormBuilderStore((s) => s.addQuestion);
  const addTitleDescription = useFormBuilderStore(
    (s) => s.addTitleDescription
  );
  const addImage = useFormBuilderStore((s) => s.addImage);

  const isEditSelected = useFormBuilderStore((s) => s.isEditSelected);
  const selectEditItem = useFormBuilderStore((s) => s.selectEditItem);
  const getEditSelectedCount = useFormBuilderStore(
    (s) => s.getEditSelectedCount
  );
  const getSectionContentCount = useFormBuilderStore(
    (s) => s.getSectionContentCount
  );

  const moveContentToSection = useFormBuilderStore((s) => s.moveContentToSection);
  const moveMultipleContentsToSection = useFormBuilderStore((s) => s.moveMultipleContentsToSection);

  // Comportamentos
  const moveToSectionBehavior = useMoveToSection({
    moveContentToSection,
    moveMultipleContentsToSection,
    sections,
    editSelectedItems,
    selectedItem,
  });

  // Ação principal - abrir clipboard menu
  const openMenu = useCallback(
    (position: ClipboardMenuPosition, target: ClipboardMenuTarget) => {
      const editSelectedCount = getEditSelectedCount();
      const allItemsCount = getTotalItemsCount();
      const sectionsCount = getSectionsCount();

      const hasClipboard = clipboardItems.length > 0;
      const clipboardItemType = getClipboardItemType(clipboardItems);

      let targetSectionContentCount = 0;
      if (target.item?.type === "section") {
        targetSectionContentCount = getSectionContentCount(target.item.id);
      } else if (target.item?.sectionId) {
        targetSectionContentCount = getSectionContentCount(target.item.sectionId);
      }

      const actions = buildClipboardMenuActions({
        contextType: target.contextType,
        targetItem: target.item,
        hasClipboard,
        clipboardItems,
        clipboardItemType,
        clipboardOperation,
        editSelectedCount,
        allItemsCount,
        sectionsCount,
        sections: moveToSectionBehavior.sections,
        targetSectionContentCount,
        selectedItem,
        hasEditSectionSelected: moveToSectionBehavior.hasEditSectionSelected
      });

      setState({
        isOpen: true,
        position,
        target,
        actions,
      });
    },
    [
      clipboardItems,
      clipboardOperation,
      getTotalItemsCount,
      getSectionsCount,
      getEditSelectedCount,
      moveToSectionBehavior,
      getSectionContentCount,
      selectedItem,
    ]
  );

  // Ação principal - fechar clipboard menu
  const closeMenu = useCallback(() => {
    setState(initialState);
  }, []);

  // Execução de ações do menu
  const executeAction = useCallback(
    (actionId: ClipboardMenuActionType) => {
      const { target } = state;
      if (!target) return;

      const targetItem = target.item;
      const clipboardItemType = getClipboardItemType(clipboardItems);

      switch (actionId) {
        case "copy":
          copyAction();
          break;

        case "cut":
          cutAction();
          break;

        case "paste_above": {
          if (!targetItem) break;

          if (clipboardItemType === "section") {
            if (targetItem.type === "section") {
              pasteSectionsBeforeAction(targetItem.id);
            } else if (targetItem.sectionId) {
              pasteSectionsBeforeAction(targetItem.sectionId);
            }
          } else if (clipboardItemType === "content") {
            if (targetItem.sectionId && targetItem.type !== "section") {
              pasteBeforeItemAction(targetItem.id, targetItem.sectionId);
            }
          }
          break;
        }

        case "paste_below": {
          if (!targetItem) break;

          if (clipboardItemType === "section") {
            if (targetItem.type === "section") {
              pasteSectionsAfterAction(targetItem.id);
            } else if (targetItem.sectionId) {
              pasteSectionsAfterAction(targetItem.sectionId);
            }
          } else if (clipboardItemType === "content") {
            if (targetItem.sectionId && targetItem.type !== "section") {
              pasteAfterItemAction(targetItem.id, targetItem.sectionId);
            }
          }
          break;
        }

        case "paste_section_start": {
          if (!targetItem || targetItem.type !== "section") break;

          pasteContentsAction(
            clipboardItems,
            targetItem.id,
            clipboardOperation,
            "start"
          );

          if (clipboardOperation === "cut") {
            setTimeout(() => removeClipboardSourceItems(), 10);
          }

          setTimeout(() => clearClipboard(), 20);
          break;
        }

        case "paste_section_end": {
          if (!targetItem || targetItem.type !== "section") break;

          pasteContentsAction(
            clipboardItems,
            targetItem.id,
            clipboardOperation,
            "end"
          );

          if (clipboardOperation === "cut") {
            setTimeout(() => removeClipboardSourceItems(), 10);
          }

          setTimeout(() => clearClipboard(), 20);
          break;
        }

        case "paste_first_section": {
          const firstSection = sections[0];
          if (firstSection) {
            if (clipboardItemType === "section") {
              pasteAction(firstSection.id, "start");
            } else {
              pasteContentsAction(
                clipboardItems,
                firstSection.id,
                clipboardOperation,
                "end"
              );

              if (clipboardOperation === "cut") {
                setTimeout(() => removeClipboardSourceItems(), 10);
              }

              setTimeout(() => clearClipboard(), 20);
            }
          }
          break;
        }

        case "paste_last_section": {
          const lastSection = sections[sections.length - 1];
          if (lastSection) {
            if (clipboardItemType === "section") {
              pasteAction(undefined, "end");
            } else {
              pasteContentsAction(
                clipboardItems,
                lastSection.id,
                clipboardOperation,
                "end"
              );

              if (clipboardOperation === "cut") {
                setTimeout(() => removeClipboardSourceItems(), 10);
              }

              setTimeout(() => clearClipboard(), 20);
            }
          }
          break;
        }

        case "paste_new_section": {
          const newSectionId = addSection("Nova Seção");

          setTimeout(() => {
            pasteContentsAction(
              clipboardItems,
              newSectionId,
              clipboardOperation,
              "start"
            );

            if (clipboardOperation === "cut") {
              setTimeout(() => removeClipboardSourceItems(), 10);
            }

            setTimeout(() => clearClipboard(), 20);
          }, 50);
          break;
        }

        case "duplicate":
          duplicateAction();
          break;

        case "delete":
          deleteSelectedAction();
          break;

        case "add_section":
          if (selectedItem?.type === "section") {
            addSectionAfter(selectedItem.id);
          } else if (selectedItem?.sectionId) {
            addSectionAfter(selectedItem.sectionId);
          } else if (targetItem?.type === "section") {
            addSectionAfter(targetItem.id);
          } else {
            addSection();
          }
          break;

        case "add_question":
          if (targetItem?.type === "section") {
            addQuestion(targetItem.id, "short_text");
          }
          break;

        case "add_title_description":
          if (targetItem?.type === "section") {
            addTitleDescription(targetItem.id);
          }
          break;

        case "add_image":
          if (targetItem?.type === "section") {
            addImage(targetItem.id);
          }
          break;

        case "select_all":
          selectAllAction();
          break;

        case "deselect_all":
          deselectAllAction();
          break;

        case "move_to_selected_section": {
          if (!targetItem) break;
          moveToSectionBehavior.moveToSelectedSection(targetItem);
          break;
        }

        case "select_section_to_move_item": {
          // Abre o painel de seleção de seção
          moveToSectionBehavior.open();
          break;
        }

        default:
          console.warn(`Ação não implementada: ${actionId}`);
      }

      closeMenu();
    },
    [
      state,
      selectedItem,
      clipboardItems,
      clipboardOperation,
      sections,
      moveToSectionBehavior,
      copyAction,
      cutAction,
      pasteAction,
      pasteBeforeItemAction,
      pasteAfterItemAction,
      pasteSectionsBeforeAction,
      pasteSectionsAfterAction,
      pasteContentsAction,
      removeClipboardSourceItems,
      clearClipboard,
      duplicateAction,
      deleteSelectedAction,
      selectAllAction,
      deselectAllAction,
      addSection,
      addSectionAfter,
      addQuestion,
      addTitleDescription,
      addImage,
      closeMenu,
    ]
  );

  // Comportamento do menu no canvas
  const handleCanvasContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      openMenu(
        { x: e.clientX, y: e.clientY },
        {
          item: null,
          contextType: "canvas",
          isTargetSelected: false,
        }
      );
    },
    [openMenu]
  );

  // Comportamento do menu em seções
  const handleSectionContextMenu = useCallback(
    (e: React.MouseEvent, sectionId: string) => {
      e.preventDefault();
      e.stopPropagation();

      const targetItem = {
        id: sectionId,
        type: "section" as const,
        sectionId: null,
      };

      const isTargetSelected = isEditSelected(sectionId);

      if (!isTargetSelected) {
        selectEditItem(targetItem, () => {
          const contextType = determineContextType(targetItem, 1);

          openMenu(
            { x: e.clientX, y: e.clientY },
            {
              item: targetItem,
              contextType,
              isTargetSelected: true,
            }
          );
        });
      } else {
        const currentSelection = getEditSelectedCount();
        const contextType = determineContextType(targetItem, currentSelection);

        openMenu(
          { x: e.clientX, y: e.clientY },
          {
            item: targetItem,
            contextType,
            isTargetSelected: true,
          }
        );
      }
    },
    [openMenu, isEditSelected, selectEditItem, getEditSelectedCount]
  );

  // Comportamento do menu em itens de conteúdo
  const handleContentContextMenu = useCallback(
    (
      e: React.MouseEvent,
      sectionId: string,
      contentId: string,
      contentType: FormContentType
    ) => {
      e.preventDefault();
      e.stopPropagation();

      const targetItem = {
        id: contentId,
        type: contentType,
        sectionId,
      };

      const isTargetSelected = isEditSelected(contentId);

      if (!isTargetSelected) {
        selectEditItem(targetItem, () => {
          const contextType = determineContextType(targetItem, 1);

          openMenu(
            { x: e.clientX, y: e.clientY },
            {
              item: targetItem,
              contextType,
              isTargetSelected: true,
            }
          );
        });
      } else {
        const currentSelection = getEditSelectedCount();
        const contextType = determineContextType(targetItem, currentSelection);

        openMenu(
          { x: e.clientX, y: e.clientY },
          {
            item: targetItem,
            contextType,
            isTargetSelected: true,
          }
        );
      }
    },
    [openMenu, isEditSelected, selectEditItem, getEditSelectedCount]
  );

  const contextValue: BuilderClipboardMenuContextValue = useMemo(
    () => ({
      state,
      refs: {
        menuRef,
        moveToSectionPanelRef,
      },
      moveToSectionBehavior,
      openMenu,
      closeMenu,
      executeAction,
      handleCanvasContextMenu,
      handleSectionContextMenu,
      handleContentContextMenu,
    }),
    [
      state,
      moveToSectionBehavior,
      openMenu,
      closeMenu,
      executeAction,
      handleCanvasContextMenu,
      handleSectionContextMenu,
      handleContentContextMenu,
    ]
  );

  return (
    <BuilderClipboardMenuContext.Provider value={contextValue}>
      {children}
    </BuilderClipboardMenuContext.Provider>
  );
};

export default BuilderClipboardMenuProvider;