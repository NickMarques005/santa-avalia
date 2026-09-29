import { RefObject, useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderEditSelection } from "@/features/form-builder/contexts/FormBuilderEditSelectionContext";
import {
  useMarqueeSelection,
  MarqueeSelectionRect,
} from "@/shared/hooks/ui/selection/useMarqueeSelection";
import { BUILDER_DATA_ATTRIBUTES } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";

export interface UseBuilderMarqueeSelectionResult {
  rect: MarqueeSelectionRect | null;
  isSelecting: boolean;
}

// Liga a lógica genérica de useMarqueeSelection (shared/hooks/ui/selection)
// ao domínio do Form Builder: resolve os ids capturados pelo retângulo em
// SelectedBuilderItem[] (usando os dados reais do form) e aplica na seleção
// de edição, unindo com a seleção atual quando o gesto começou com
// Shift/Ctrl pressionado (mesma convenção do clique com modificador).
export const useBuilderMarqueeSelection = (
  canvasRef: RefObject<HTMLElement | null>,
  options?: { disabled?: boolean },
): UseBuilderMarqueeSelectionResult => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const { setEditSelection, getEditSelectedItems } =
    useFormBuilderEditSelection();

  const getItemId = useCallback(
    (element: HTMLElement) =>
      element.getAttribute(BUILDER_DATA_ATTRIBUTES.ITEM_ID),
    [],
  );

  const resolveSelectedItems = useCallback(
    (ids: string[]): SelectedBuilderItem[] => {
      const idSet = new Set(ids);
      const items: SelectedBuilderItem[] = [];

      sections.forEach((section) => {
        if (idSet.has(section.id)) {
          items.push({ id: section.id, type: "section", sectionId: null });
        }
        section.content.forEach((content) => {
          if (idSet.has(content.id)) {
            items.push({
              id: content.id,
              type: content.type,
              sectionId: section.id,
            });
          }
        });
      });

      return items;
    },
    [sections],
  );

  const handleSelectionChange = useCallback(
    (ids: string[], additive: boolean) => {
      const matched = resolveSelectedItems(ids);

      if (!additive) {
        setEditSelection(matched);
        return;
      }

      const current = getEditSelectedItems();
      const merged = [...current];
      matched.forEach((item) => {
        if (!merged.some((existing) => existing.id === item.id)) {
          merged.push(item);
        }
      });
      setEditSelection(merged);
    },
    [resolveSelectedItems, setEditSelection, getEditSelectedItems],
  );

  return useMarqueeSelection({
    containerRef: canvasRef,
    itemSelector: `[${BUILDER_DATA_ATTRIBUTES.ITEM_ID}]`,
    getItemId,
    onSelectionChange: handleSelectionChange,
    disabled: options?.disabled,
  });
};

export default useBuilderMarqueeSelection;
