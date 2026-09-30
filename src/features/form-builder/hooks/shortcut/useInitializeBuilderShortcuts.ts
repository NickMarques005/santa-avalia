import { useMemo } from "react";
import { BuilderShortcutHandler } from "../../types/builder-shortcut.types";
import { useBuilderItemNavigation } from "../../contexts/BuilderItemNavigationContext";
import { useBuilderMainMenu } from "../../contexts/BuilderMainMenuContext";
import { useBuilderFormActions } from "../../contexts/BuilderFormActionsContext";
import { useBuilderMediaAlignment } from "../../contexts/BuilderMediaAligmentContext";
import { useRegisterShortcuts } from "./useRegisterBuilderShortcuts";
import { useBuilderTabNavigation } from "../../contexts/BuilderTabNavigationContext";
import { useBuilderHistory } from "../../contexts/BuilderHistoryContext";
import { useBuilderItemDisplacement } from "../../contexts/BuilderItemDisplacementContext";
import { useFormBuilderClipboard } from "../../contexts/FormBuilderClipboardContext";
import { useFormBuilderEditSelection } from "../../contexts/FormBuilderEditSelectionContext";
import { useBuilderClipboardMenu } from "../../contexts/BuilderClipboardMenuContext";
import { useFormBuilderSelection } from "../../contexts/FormBuilderSelectionContext";
import { useIsFormStructureLocked } from "../useIsFormStructureLocked";

const STRUCTURE_MUTATING_SHORTCUT_CATEGORIES = new Set<string>([
  "form-actions",
  "media-alignment",
  "editing",
]);

export const useInitializeBuilderShortcuts = () => {
  // Contexts
  const itemNavigation = useBuilderItemNavigation();
  const tabNavigation = useBuilderTabNavigation();
  const menu = useBuilderMainMenu();
  const actions = useBuilderFormActions();
  const media = useBuilderMediaAlignment();
  const displacement = useBuilderItemDisplacement();
  const history = useBuilderHistory();
  const clipboard = useFormBuilderClipboard();
  const editSelection = useFormBuilderEditSelection();
  const clipboardMenu = useBuilderClipboardMenu();
  const { selectedItem: uiSelectedItem } = useFormBuilderSelection();
  // Copiar/Recortar devem funcionar tanto com a edit selection (shift/ctrl
  // click ou seleção via menu de contexto) quanto com a seleção simples de
  // um único clique esquerdo (UI selection) — mesmo fallback usado por
  // duplicar/excluir.
  const hasEditSelection =
    editSelection.selectedItems.length > 0 || uiSelectedItem !== null;

  // Definição de todos os shortcuts
  const allShortcuts = useMemo<BuilderShortcutHandler[]>(
    () => [
      // Atalhos para Navegação
      {
        keys: ["Ctrl", "j"],
        handler: () => itemNavigation.goToNextItem(),
        category: "navigation",
        actionLabel: "Ir para a próxima questão",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "k"],
        handler: () => itemNavigation.goToPreviousItem(),
        category: "navigation",
        actionLabel: "Ir para a questão anterior",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Home"],
        handler: () => itemNavigation.goToFirstItem(),
        category: "navigation",
        actionLabel: "Ir para a primeira questão",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "End"],
        handler: () => itemNavigation.goToLastItem(),
        category: "navigation",
        actionLabel: "Ir para a última questão",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "1"],
        handler: () => tabNavigation.moveToTab("form"),
        category: "navigation",
        actionLabel: "Mover para a seção Formulário",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "2"],
        handler: () => tabNavigation.moveToTab("templates"),
        category: "navigation",
        actionLabel: "Mover para a seção Templates",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "3"],
        handler: () => tabNavigation.moveToTab("settings"),
        category: "navigation",
        actionLabel: "Mover para a seção Configurações",
        preventDefault: true,
      },

      // Atalhos para Comandos de Arquivo
      {
        keys: ["Ctrl", "d"],
        handler: () => menu.handleMakeCopy(),
        category: "file-commands",
        actionLabel: "Fazer uma cópia",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "p"],
        handler: () => menu.handlePrint(),
        category: "file-commands",
        actionLabel: "Imprimir",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "s"],
        handler: () => menu.handleSaveForm(),
        category: "file-commands",
        actionLabel: "Salvar (autosave sempre ativo)",
        preventDefault: true,
      },

      // Atalhos para Menu
      {
        keys: ["Ctrl", "/"],
        handler: () => menu.handleKeyboardShortcuts(),
        category: "menus",
        actionLabel: "Mostrar atalhos do teclado",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Alt", "t"],
        handler: () => menu.handleCustomizeTheme(),
        category: "menus",
        actionLabel: "Abrir painel de tema",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "p"],
        handler: () => menu.handlePreview(),
        category: "menus",
        actionLabel: "Visualizar preview",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Enter"],
        handler: () => menu.handlePublish(),
        category: "menus",
        actionLabel: "Publicar formulário",
        preventDefault: true,
      },

      // Atalhos para Ações de Formulário
      {
        keys: ["Alt", "i"],
        handler: () => actions.addNewQuestion(),
        category: "form-actions",
        actionLabel: "Adicionar nova questão",
        preventDefault: true,
      },
      {
        keys: ["Alt", "q"],
        handler: () => actions.addNewQuestion(),
        category: "form-actions",
        actionLabel: "Adicionar nova questão (alternativo)",
        preventDefault: true,
      },
      {
        keys: ["Alt", "Shift", "i"],
        handler: () => actions.addNewSection(),
        category: "form-actions",
        actionLabel: "Adicionar nova seção",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "d"],
        handler: () => actions.duplicateSelectedItem(),
        category: "form-actions",
        actionLabel: "Duplicar item selecionado",
        preventDefault: true,
      },
      {
        keys: ["Delete"],
        handler: () => actions.deleteSelectedItem(),
        category: "form-actions",
        actionLabel: "Excluir item selecionado",
        preventDefault: false,
      },
      {
        keys: ["Ctrl", "ArrowUp"],
        handler: () => displacement.moveItemUp(),
        category: "form-actions",
        actionLabel: "Mover item para cima",
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "ArrowDown"],
        handler: () => displacement.moveItemDown(),
        category: "form-actions",
        actionLabel: "Mover item para baixo",
        preventDefault: true,
      },

      // Atalhos para Alinhamento de Mídia
      {
        keys: ["Ctrl", "Shift", "l"],
        handler: () => media.alignMediaLeft(),
        category: "media-alignment",
        actionLabel: "Alinhar à esquerda",
        enabled: media.canAlignMedia,
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "c"],
        handler: () => media.alignMediaCenter(),
        category: "media-alignment",
        actionLabel: "Alinhar ao centro",
        enabled: media.canAlignMedia,
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Shift", "r"],
        handler: () => media.alignMediaRight(),
        category: "media-alignment",
        actionLabel: "Alinhar à direita",
        enabled: media.canAlignMedia,
        preventDefault: true,
      },

      // Atalhos para Edição
      {
        keys: ["Ctrl", "z"],
        handler: () => history.handleUndo(),
        category: "editing",
        actionLabel: "Desfazer",
        enabled: history.canUndo,
      },
      {
        keys: ["Ctrl", "y"],
        handler: () => history.handleRedo(),
        category: "editing",
        actionLabel: "Refazer",
        enabled: history.canRedo,
      },
      {
        keys: ["Ctrl", "Shift", "z"],
        handler: () => history.handleRedo(),
        category: "editing",
        actionLabel: "Refazer (alternativo)",
        enabled: history.canRedo,
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Alt", "ArrowUp"],
        handler: () => displacement.moveOptionUp(),
        category: "editing",
        actionLabel: "Mover a opção para cima",
        enabled: displacement.canMoveOptionUp,
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "Alt", "ArrowDown"],
        handler: () => displacement.moveOptionDown(),
        category: "editing",
        actionLabel: "Mover a opção para baixo",
        enabled: displacement.canMoveOptionDown,
        preventDefault: true,
      },
      {
        keys: ["Ctrl", "c"],
        handler: () => clipboard.copy(),
        category: "editing",
        actionLabel: "Copiar",
        enabled: hasEditSelection,
      },
      {
        keys: ["Ctrl", "x"],
        handler: () => clipboard.cut(),
        category: "editing",
        actionLabel: "Recortar",
        enabled: hasEditSelection,
      },
      {
        keys: ["Ctrl", "v"],
        handler: () => clipboardMenu.pasteBelowSelection(),
        category: "editing",
        actionLabel: "Colar Abaixo",
        enabled: clipboard.canPaste,
      },
    ],
    [
      itemNavigation,
      tabNavigation,
      menu,
      actions,
      media,
      displacement,
      history,
      clipboard,
      clipboardMenu,
      hasEditSelection,
    ]
  );

  // Form publicado/arquivado: estrutura congelada — os atalhos que alteram o form (adicionar/duplicar/
  // excluir/mover, alinhar mídia, desfazer/refazer/recortar/colar) não são registrados; navegação,
  // menus e comandos de arquivo continuam.
  const isLocked = useIsFormStructureLocked();
  const activeShortcuts = useMemo(
    () =>
      isLocked
        ? allShortcuts.filter((shortcut) => !STRUCTURE_MUTATING_SHORTCUT_CATEGORIES.has(shortcut.category))
        : allShortcuts,
    [allShortcuts, isLocked],
  );

  // Registra todos os shortcuts
  useRegisterShortcuts(activeShortcuts);
};