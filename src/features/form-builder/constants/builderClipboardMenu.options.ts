import type { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  ClipboardItemType,
  ClipboardMenuActionType,
  ClipboardMenuContextType,
} from "@/features/form-builder/types/form-builder-clipboard.types";

// Mapeamento de ícones por ação
import {
  LuArrowDownToLine,
  LuArrowUpToLine,
  LuClipboard,
  LuCopy,
  LuCopyPlus,
  LuFolderCheck,
  LuFolderSearch,
  LuImage,
  LuVideo,
  LuMessageCircleQuestion,
  LuMove,
  LuScissors,
  LuSquareArrowDown,
  LuSquareArrowUp,
  LuSquareCheck,
  LuSquarePlus,
  LuSquareX,
  LuTrash2,
} from "react-icons/lu";
import { IconType } from "react-icons";
import {
  HiOutlineArrowDownOnSquareStack,
  HiOutlineArrowUpOnSquareStack,
} from "react-icons/hi2";
import { TbTextSize } from "react-icons/tb";

export const CLIPBOARD_MENU_ICONS: Record<ClipboardMenuActionType, IconType> = {
  copy: LuCopy,
  cut: LuScissors,
  paste: LuClipboard,
  paste_above: HiOutlineArrowUpOnSquareStack,
  paste_below: HiOutlineArrowDownOnSquareStack,
  paste_section_start: LuArrowUpToLine,
  paste_section_end: LuArrowDownToLine,
  paste_first_section: LuSquareArrowUp,
  paste_last_section: LuSquareArrowDown,
  paste_new_section: LuSquarePlus,
  duplicate: LuCopyPlus,
  delete: LuTrash2,
  add_section: LuSquarePlus,
  add_question: LuMessageCircleQuestion,
  add_title_description: TbTextSize,
  add_image: LuImage,
  add_video: LuVideo,
  select_all: LuSquareCheck,
  deselect_all: LuSquareX,
  move_to_selected_section: LuFolderCheck,
  open_submenu_move_to_section: LuMove,
  select_section_to_move_item: LuFolderSearch,
};

// Params do builder
export interface ClipboardMenuActionsBuilderParams {
  contextType: ClipboardMenuContextType;
  targetItem: SelectedBuilderItem | null;
  hasClipboard: boolean;
  clipboardItems: Array<{
    type: string;
    id: string;
  }>;
  clipboardItemType: ClipboardItemType | null;
  clipboardOperation: "copy" | "cut" | null;
  editSelectedCount: number;
  hasEditSectionSelected: boolean;
  allItemsCount: number;
  sectionsCount: number;
  sections: Array<{
    id: string;
    title: string;
  }>;
  targetSectionContentCount: number;
  selectedItem: SelectedBuilderItem | null;
}

// Helpers de pluralização
const getItemCountLabel = (
  count: number,
  singular: string,
  plural: string,
): string => {
  return count === 1 ? singular : plural;
};
const getClipboardItemLabel = (
  items: Array<{
    type: string;
  }>,
  includeCount: boolean = false,
): string => {
  if (items.length === 0) return "";
  const sectionCount = items.filter((item) => item.type === "section").length;
  const contentCount = items.length - sectionCount;

  // Se tem seções
  if (sectionCount > 0) {
    const label = getItemCountLabel(sectionCount, "Seção", "Seções");
    return includeCount ? `${sectionCount} ${label}` : label;
  }

  // Só conteúdos
  const label = getItemCountLabel(contentCount, "Item", "Itens");
  return includeCount ? `${contentCount} ${label}` : label;
};

// Determina tipo de item no clipboard
export const getClipboardItemType = (
  clipboardItems: Array<{
    type: string;
  }>,
): ClipboardItemType | null => {
  if (clipboardItems.length === 0) return null;
  const hasSection = clipboardItems.some((item) => item.type === "section");
  return hasSection ? "section" : "content";
};

// Construção de lista de ações do clipboard
export const buildClipboardMenuActions = (
  params: ClipboardMenuActionsBuilderParams,
): ActionDropdownOption<ClipboardMenuActionType>[] => {
  const {
    contextType,
    targetItem,
    hasClipboard,
    clipboardItems,
    clipboardItemType,
    editSelectedCount,
    allItemsCount,
    sectionsCount,
    targetSectionContentCount = 0,
    selectedItem,
    hasEditSectionSelected,
  } = params;
  const actions: ActionDropdownOption<ClipboardMenuActionType>[] = [];

  // Contexto de clipboard menu - Canvas
  if (contextType === "canvas") {
    const addSectionLabel = selectedItem
      ? "Adicionar Seção Após Seleção"
      : "Adicionar Seção";
    actions.push({
      label: addSectionLabel,
      value: "add_section",
      icon: CLIPBOARD_MENU_ICONS.add_section,
      hasBottomDivider: true,
    });

    // Lógica de colar no canvas
    if (hasClipboard) {
      if (clipboardItemType === "section") {
        // Seções colam no início ou final
        const itemLabel = getClipboardItemLabel(clipboardItems);
        actions.push(
          {
            label: `Colar ${itemLabel} no Início`,
            value: "paste_first_section",
            icon: CLIPBOARD_MENU_ICONS.paste_first_section,
          },
          {
            label: `Colar ${itemLabel} no Final`,
            value: "paste_last_section",
            icon: CLIPBOARD_MENU_ICONS.paste_last_section,
            hasBottomDivider: true,
          },
        );
      } else if (clipboardItemType === "content") {
        const itemLabel = getClipboardItemLabel(clipboardItems);

        // Conteúdos precisam de uma seção alvo
        if (sectionsCount === 0) {
          // Sem seções: cria nova seção
          actions.push({
            label: `Colar ${itemLabel} em Nova Seção`,
            value: "paste_new_section",
            icon: CLIPBOARD_MENU_ICONS.paste_new_section,
            hasBottomDivider: true,
          });
        } else if (sectionsCount === 1) {
          // Uma seção: cola nela
          actions.push({
            label: `Colar ${itemLabel} na Seção`,
            value: "paste_last_section",
            icon: CLIPBOARD_MENU_ICONS.paste_last_section,
            hasBottomDivider: true,
          });
        } else {
          // Múltiplas seções: oferece opções
          actions.push(
            {
              label: `Colar ${itemLabel} na Primeira Seção`,
              value: "paste_first_section",
              icon: CLIPBOARD_MENU_ICONS.paste_first_section,
            },
            {
              label: `Colar ${itemLabel} na Última Seção`,
              value: "paste_last_section",
              icon: CLIPBOARD_MENU_ICONS.paste_last_section,
              hasBottomDivider: true,
            },
          );
        }
      }
    }

    // Seleção
    if (editSelectedCount === 0) {
      actions.push({
        label: "Selecionar Tudo",
        value: "select_all",
        icon: CLIPBOARD_MENU_ICONS.select_all,
      });
    } else {
      if (editSelectedCount !== allItemsCount) {
        actions.push({
          label: "Selecionar Tudo",
          value: "select_all",
          icon: CLIPBOARD_MENU_ICONS.select_all,
        });
      }
      actions.push({
        label: "Desselecionar Tudo",
        value: "deselect_all",
        icon: CLIPBOARD_MENU_ICONS.deselect_all,
        hasBottomDivider: true,
      });
      const selectedLabel = getItemCountLabel(
        editSelectedCount,
        "Item",
        "Itens",
      );
      actions.push({
        label: `Remover ${editSelectedCount} ${selectedLabel}`,
        value: "delete",
        icon: CLIPBOARD_MENU_ICONS.delete,
        variant: "danger",
      });
    }
    return actions;
  }

  // Contexto de clipboard menu - Seção
  if (contextType === "section") {
    // Adicionar conteúdo
    actions.push(
      {
        label: "Adicionar Questão",
        value: "add_question",
        icon: CLIPBOARD_MENU_ICONS.add_question,
      },
      {
        label: "Adicionar Título e Descrição",
        value: "add_title_description",
        icon: CLIPBOARD_MENU_ICONS.add_title_description,
      },
      {
        label: "Adicionar Imagem",
        value: "add_image",
        icon: CLIPBOARD_MENU_ICONS.add_image,
      },
      {
        label: "Adicionar Vídeo",
        value: "add_video",
        icon: CLIPBOARD_MENU_ICONS.add_video,
        hasBottomDivider: true,
      },
    );

    // Operações de clipboard
    if (editSelectedCount > 0) {
      actions.push(
        {
          label: "Duplicar",
          value: "duplicate",
          icon: CLIPBOARD_MENU_ICONS.duplicate,
        },
        {
          label: "Copiar",
          value: "copy",
          icon: CLIPBOARD_MENU_ICONS.copy,
        },
        {
          label: "Recortar",
          value: "cut",
          icon: CLIPBOARD_MENU_ICONS.cut,
        },
      );
    }

    // Colar
    if (hasClipboard) {
      const itemLabel = getClipboardItemLabel(clipboardItems);
      if (clipboardItemType === "section") {
        // Seções colam antes/depois de outras seções
        actions.push(
          {
            label: `Colar ${itemLabel} Acima`,
            value: "paste_above",
            icon: CLIPBOARD_MENU_ICONS.paste_above,
          },
          {
            label: `Colar ${itemLabel} Abaixo`,
            value: "paste_below",
            icon: CLIPBOARD_MENU_ICONS.paste_below,
          },
        );
      } else if (clipboardItemType === "content") {
        // Verifica se a seção está vazia
        if (targetSectionContentCount === 0) {
          // Seção vazia: apenas "Colar Aqui"
          actions.push({
            label: `Colar ${itemLabel} Aqui`,
            value: "paste_section_start",
            icon: CLIPBOARD_MENU_ICONS.paste_section_start,
          });
        } else {
          // Seção com itens: mostra início e final
          actions.push(
            {
              label: `Colar ${itemLabel} no Início`,
              value: "paste_section_start",
              icon: CLIPBOARD_MENU_ICONS.paste_section_start,
            },
            {
              label: `Colar ${itemLabel} no Final`,
              value: "paste_section_end",
              icon: CLIPBOARD_MENU_ICONS.paste_section_end,
            },
          );
        }
      }
    }

    // Deletar
    if (editSelectedCount > 0) {
      actions.push({
        label: "Deletar Seção",
        value: "delete",
        icon: CLIPBOARD_MENU_ICONS.delete,
        variant: "danger",
        hasBottomDivider: true,
      });
    }
    return actions;
  }

  // Contexto de clipboard menu - itens de conteúdo
  if (contextType === "content") {
    // Operações básicas
    if (editSelectedCount > 0) {
      actions.push(
        {
          label: "Duplicar",
          value: "duplicate",
          icon: CLIPBOARD_MENU_ICONS.duplicate,
        },
        {
          label: "Copiar",
          value: "copy",
          icon: CLIPBOARD_MENU_ICONS.copy,
        },
        {
          label: "Recortar",
          value: "cut",
          icon: CLIPBOARD_MENU_ICONS.cut,
        },
      );
    }
    if (hasClipboard && targetItem) {
      const itemLabel = getClipboardItemLabel(clipboardItems);
      if (clipboardItemType === "section") {
        // Seções colam ao redor da seção pai
        const parentSectionContext = targetItem.sectionId;
        if (parentSectionContext) {
          actions.push(
            {
              label: `Colar ${itemLabel} Acima da Seção Atual`,
              value: "paste_above",
              icon: CLIPBOARD_MENU_ICONS.paste_above,
            },
            {
              label: `Colar ${itemLabel} Abaixo da Seção Atual`,
              value: "paste_below",
              icon: CLIPBOARD_MENU_ICONS.paste_below,
            },
          );
        }
      } else if (clipboardItemType === "content") {
        // Conteúdos colam acima/abaixo
        actions.push(
          {
            label: `Colar ${itemLabel} Acima`,
            value: "paste_above",
            icon: CLIPBOARD_MENU_ICONS.paste_above,
          },
          {
            label: `Colar ${itemLabel} Abaixo`,
            value: "paste_below",
            icon: CLIPBOARD_MENU_ICONS.paste_below,
          },
        );
      }
    }
    console.log(targetItem);

    // Opção "Mover para Seção"
    // Só mostra se:
    // 1. Tem mais de 1 seção no formulário
    // 2. Nenhum item selecionado é do tipo "section"
    // 3. O target atual tem um sectionId (está dentro de uma seção)
    if (
      sectionsCount > 1 &&
      editSelectedCount > 0 &&
      !hasEditSectionSelected &&
      targetItem?.sectionId
    ) {
      const moveSubmenu: ActionDropdownOption<ClipboardMenuActionType>[] = [];

      // Verifica se selectedItem (UI) é uma seção e é diferente da seção atual
      const isSelectedItemSection = selectedItem?.type === "section";
      const isDifferentSection = selectedItem?.id !== targetItem.sectionId;
      if (isSelectedItemSection && isDifferentSection) {
        moveSubmenu.push({
          label: "Mover para Seção Selecionada",
          value: "move_to_selected_section",
          icon: CLIPBOARD_MENU_ICONS.move_to_selected_section,
        });
      }

      // Sempre mostra opção de escolher manualmente
      moveSubmenu.push({
        label: "Selecionar Seção...",
        value: "select_section_to_move_item",
        icon: CLIPBOARD_MENU_ICONS.select_section_to_move_item,
      });
      actions.push({
        label: "Mover para Seção",
        value: "select_section_to_move_item",
        icon: LuMove,
        submenu: moveSubmenu,
        hasBottomDivider: true,
      });
    }

    // Deletar
    if (editSelectedCount > 0) {
      const itemLabel =
        editSelectedCount === 1
          ? targetItem?.type === "question"
            ? "Questão"
            : targetItem?.type === "title-description"
              ? "Título/Descrição"
              : targetItem?.type === "video"
                ? "Vídeo"
                : "Imagem"
          : `${editSelectedCount} ${getItemCountLabel(editSelectedCount, "Item", "Itens")}`;
      actions.push({
        label: `Deletar ${itemLabel}`,
        value: "delete",
        icon: CLIPBOARD_MENU_ICONS.delete,
        variant: "danger",
      });
    }
    return actions;
  }

  // Contexto de multipla seleção de itens
  if (contextType === "multiple_selection") {
    actions.push(
      {
        label: `Duplicar (${editSelectedCount})`,
        value: "duplicate",
        icon: CLIPBOARD_MENU_ICONS.duplicate,
      },
      {
        label: `Copiar (${editSelectedCount})`,
        value: "copy",
        icon: CLIPBOARD_MENU_ICONS.copy,
      },
      {
        label: `Recortar (${editSelectedCount})`,
        value: "cut",
        icon: CLIPBOARD_MENU_ICONS.cut,
      },
    );
    if (hasClipboard && clipboardItemType === "section") {
      const itemLabel = getClipboardItemLabel(clipboardItems);
      actions.push({
        label: `Colar ${itemLabel}`,
        value: "paste_last_section",
        icon: CLIPBOARD_MENU_ICONS.paste_last_section,
      });
    }

    // Opção "Mover para Seção"
    // Só mostra se:
    // 1. Tem mais de 1 seção no formulário
    // 2. Nenhum item selecionado é do tipo "section"
    // 3. O target atual tem um sectionId (está dentro de uma seção)
    if (sectionsCount > 1 && editSelectedCount > 0 && targetItem?.sectionId) {
      const moveSubmenu: ActionDropdownOption<ClipboardMenuActionType>[] = [];

      // Verifica se selectedItem (UI) é uma seção e é diferente da seção atual
      const isSelectedItemSection = selectedItem?.type === "section";
      const isDifferentSection = selectedItem?.id !== targetItem.sectionId;
      if (isSelectedItemSection && isDifferentSection) {
        moveSubmenu.push({
          label: "Mover para Seção Selecionada",
          value: "move_to_selected_section",
          icon: CLIPBOARD_MENU_ICONS.move_to_selected_section,
        });
      }

      // Sempre mostra opção de escolher manualmente
      moveSubmenu.push({
        label: "Selecionar Seção...",
        value: "select_section_to_move_item",
        icon: CLIPBOARD_MENU_ICONS.select_section_to_move_item,
      });
      actions.push({
        label: "Mover para Seção",
        value: "select_section_to_move_item",
        icon: LuMove,
        submenu: moveSubmenu,
        hasBottomDivider: true,
      });
    }
    const selectedLabel = getItemCountLabel(editSelectedCount, "Item", "Itens");
    actions.push({
      label: `Deletar ${editSelectedCount} ${selectedLabel}`,
      value: "delete",
      icon: CLIPBOARD_MENU_ICONS.delete,
      variant: "danger",
    });
    return actions;
  }
  return actions;
};

// Determina o tipo de contexto baseado no item alvo e seleção
export const determineContextType = (
  targetItem: SelectedBuilderItem | null,
  editSelectedCount: number,
): ClipboardMenuContextType => {
  if (editSelectedCount > 1) {
    return "multiple_selection";
  }
  if (!targetItem) {
    return "canvas";
  }
  if (targetItem.type === "section") {
    return "section";
  }
  return "content";
};
