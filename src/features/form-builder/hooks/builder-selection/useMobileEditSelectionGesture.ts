import { useCallback, useRef } from "react";
import { useFormBuilderEditSelection } from "@/features/form-builder/contexts/FormBuilderEditSelectionContext";
import { useFormBuilderSelection } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import { useLongPress } from "@/shared/hooks/ui/selection/useLongPress";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";

export interface UseMobileEditSelectionGestureArgs {
  item: SelectedBuilderItem;
  isMobileDevice: boolean;
}

export interface UseMobileEditSelectionGestureResult {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onTouchCancel: (e: React.TouchEvent) => void;
  // true enquanto uma interação touch está em andamento neste elemento -
  // fonte síncrona (não depende de re-render/estado) pra suprimir o
  // contextmenu nativo mesmo num frame onde isMobileDevice ainda não
  // assentou (ex: primeiro toque logo após montar).
  isTouchActive: () => boolean;
  // Chame no handler de click do card: consome o "eco" do long press e/ou
  // alterna a seleção (se já há seleção múltipla ativa). Retorna true
  // quando o click já foi totalmente tratado aqui - nesse caso o chamador
  // NÃO deve seguir pro fluxo normal de click (onSelect/onEditSelect).
  handleEditSelectionClick: (e: React.MouseEvent) => boolean;
}

const isEditableEventTarget = (target: EventTarget | null): boolean => {
  const el = target as HTMLElement | null;
  if (!el) return false;
  return (
    el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable
  );
};

// Seleção múltipla via toque e segure (equivalente mobile do Ctrl+click) -
// compartilhado entre BuilderContentItemBaseCard e BuilderSectionCard, que
// precisam do MESMO comportamento: long press entra no modo de seleção
// múltipla alternando este item, e daí em diante um toque simples em
// qualquer card (conteúdo ou seção) alterna a seleção dele também.
export const useMobileEditSelectionGesture = ({
  item,
  isMobileDevice,
}: UseMobileEditSelectionGestureArgs): UseMobileEditSelectionGestureResult => {
  const { toggleEditSelection, getEditSelectedCount } =
    useFormBuilderEditSelection();
  const {
    selectedItem: currentUISelection,
    clearSelection: clearUISelection,
  } = useFormBuilderSelection();

  const touchActiveRef = useRef(false);

  // Mesma regra do Ctrl/Shift+click desktop (useEditSelectionHandlers):
  // preserva a UI selection quando ela é uma seção e o item atual não é.
  const toggleThisItemEditSelection = useCallback(() => {
    toggleEditSelection(item);
    const shouldPreserveUISelection =
      currentUISelection?.type === "section" && item.type !== "section";
    if (!shouldPreserveUISelection) {
      clearUISelection();
    }
  }, [toggleEditSelection, item, currentUISelection, clearUISelection]);

  const handleLongPressSelect = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(15);
    }
    toggleThisItemEditSelection();
  }, [toggleThisItemEditSelection]);

  const {
    onTouchStart: onLongPressTouchStart,
    onTouchMove,
    onTouchEnd: onLongPressTouchEnd,
    onTouchCancel: onLongPressTouchCancel,
    consumeLongPress,
  } = useLongPress({
    onLongPress: handleLongPressSelect,
    disabled: !isMobileDevice,
  });

  // Mesmo filtro do click handler: nunca sequestra o toque num campo
  // editável - o usuário precisa poder posicionar o cursor/selecionar texto
  // normalmente ali.
  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (isEditableEventTarget(e.target)) return;
      touchActiveRef.current = true;
      onLongPressTouchStart(e);
    },
    [onLongPressTouchStart],
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      touchActiveRef.current = false;
      onLongPressTouchEnd(e);
    },
    [onLongPressTouchEnd],
  );

  const onTouchCancel = useCallback(
    (e: React.TouchEvent) => {
      touchActiveRef.current = false;
      onLongPressTouchCancel(e);
    },
    [onLongPressTouchCancel],
  );

  const isTouchActive = useCallback(() => touchActiveRef.current, []);

  const handleEditSelectionClick = useCallback(
    (e: React.MouseEvent): boolean => {
      if (consumeLongPress()) {
        // Click sintético "eco" do long press que já tratou a seleção
        e.preventDefault();
        return true;
      }

      // Em touch, com alguma seleção múltipla já ativa (aberta via long
      // press), um toque simples em outro item funciona como Ctrl+click
      if (
        isMobileDevice &&
        !isEditableEventTarget(e.target) &&
        getEditSelectedCount() > 0
      ) {
        toggleThisItemEditSelection();
        return true;
      }

      return false;
    },
    [consumeLongPress, isMobileDevice, getEditSelectedCount, toggleThisItemEditSelection],
  );

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
    isTouchActive,
    handleEditSelectionClick,
  };
};

export default useMobileEditSelectionGesture;
