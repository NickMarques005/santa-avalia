import React, { useMemo } from "react";
import { TbX } from "react-icons/tb";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useFormBuilderEditSelection } from "@/features/form-builder/contexts/FormBuilderEditSelectionContext";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { determineContextType } from "@/features/form-builder/constants/builderClipboardMenu.options";
import {
  ClipboardMenuActionType,
  ClipboardMenuTarget,
} from "@/features/form-builder/types/form-builder-clipboard.types";
import styles from "./BuilderMobileSelectionToolbar.module.scss";

// Toolbar dedicada pra seleção múltipla em mobile - ocupa o mesmo espaço da
// ToolboxTopBar (mutuamente exclusivas, ver BuildFormMainPage) e mostra as
// mesmas ações do menu de contexto (BuilderClipboardMenu), mas num
// ActionDropdown ancorado ao próprio botão em vez de um menu posicionado no
// ponto de toque - era isso que funcionava mal em telas pequenas.
const BuilderMobileSelectionToolbar: React.FC = () => {
  const { selectedItems, lastSelectedId, clearEditSelection } =
    useFormBuilderEditSelection();
  const clipboardMenu = useBuilderClipboardMenu();

  const count = selectedItems.length;

  // Item "representante" da seleção pra construir a lista de ações (mesma
  // escolha usada em pasteBelowSelection: o último selecionado, com
  // fallback pro último item do array).
  const targetItem = useMemo(() => {
    if (selectedItems.length === 0) return null;
    return (
      selectedItems.find((item) => item.id === lastSelectedId) ??
      selectedItems[selectedItems.length - 1]
    );
  }, [selectedItems, lastSelectedId]);

  const target: ClipboardMenuTarget | null = targetItem
    ? {
        item: targetItem,
        contextType: determineContextType(targetItem, count),
        isTargetSelected: true,
      }
    : null;

  const actions = target ? clipboardMenu.getActionsForTarget(target) : [];

  const handleSelectAction = (value: ClipboardMenuActionType) => {
    if (!target) return;
    clipboardMenu.executeActionForTarget(value, target);
  };

  if (count === 0 || !target) return null;

  return (
    <div className={styles.selectionToolbarContainer}>
      <div className={styles.selectionInfo}>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={clearEditSelection}
          aria-label="Cancelar seleção"
          title="Cancelar seleção"
        >
          <TbX size={20} color="currentColor" />
        </button>
        <span className={styles.countLabel}>
          {count} {count === 1 ? "item selecionado" : "itens selecionados"}
        </span>
      </div>

      {actions.length > 0 && (
        <ActionDropdown
          actions={actions}
          onSelect={handleSelectAction}
          iconOnly
          showChevron={false}
          radius="circle"
          ariaLabel="Ações da seleção"
        />
      )}
    </div>
  );
};

export default BuilderMobileSelectionToolbar;
