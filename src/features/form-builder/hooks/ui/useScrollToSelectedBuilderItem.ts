import { useEffect, useMemo, useRef } from "react";
import type { SelectedBuilderItem } from "@/shared/types/features/builder/form-builder-selection.types";
import { findBuilderElement } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";
import { useScrollToElement } from "@/shared/hooks/ui/scroll/useScrollToElement";
import { UseScrollToElementOptions } from "@/shared/types/ui/scroll.types";

export interface UseScrollToSelectedBuilderItemOptions
  extends Omit<UseScrollToElementOptions, "scrollContainerDataAttribute"> {
  autoScrollEnabled?: boolean; // Habilita/desabilita o scroll automático
}

/** Hook para fazer scroll até um item selecionado do form builder
 * Faz uma verificação para validar que o componente selecionado está dentro da viewport (com min de visibilidade)
 * para decidir se utilizará scroll ou não
**/
export function useScrollToSelectedBuilderItem(
  selectedItem: SelectedBuilderItem | null,
  options: UseScrollToSelectedBuilderItemOptions = {}
) {
  const {
    behavior = "smooth",        // Faz scroll suave
    block = "center",           // Faz scroll para o centro da interface
    offset = -80,               // Offset de -80px
    delay = 150,                // Tempo de delay 150ms
    onlyIfNotVisible = true,    // Só faz scroll se o elemento não estiver visível
    visibilityMargin = 40,      // Margem de 40px
    minVisiblePercentage = 60,  // Requer 60% visível para não fazer scroll
    autoScrollEnabled = true,   // Habilita/desabilita o scroll automático
    onScrollComplete,           // Callback de conclusão do scroll
  } = options;

  const lastSelectedKeyRef = useRef<string | null>(null);

  // Cria uma chave única para o item selecionado
  const selectedKey = useMemo(() => {
    if (!selectedItem) return null;
    return `${selectedItem.type}-${selectedItem.id}`;
  }, [selectedItem]);

  // Encontra o elemento DOM correspondente ao item selecionado
  const targetElement = useMemo(() => {
    if (!autoScrollEnabled || !selectedItem) return null;

    // Evita buscar o mesmo elemento novamente
    if (selectedKey === lastSelectedKeyRef.current) {
      return null;
    }

    const element = findBuilderElement(selectedItem.id, selectedItem.type);

    if (!element) {
      console.warn(
        "[useScrollToSelectedBuilderItem] Elemento não encontrado:",
        selectedItem
      );
      return null;
    }

    lastSelectedKeyRef.current = selectedKey;
    return element;
  }, [selectedItem, selectedKey, autoScrollEnabled]);

  // Usa o hook de scroll com as opções configuradas
  useScrollToElement(targetElement, {
    behavior,
    block,
    offset,
    delay,
    onlyIfNotVisible,
    visibilityMargin,
    minVisiblePercentage,
    // Usa o data attribute específico do builder para encontrar o container
    scrollContainerDataAttribute: "builder-scroll-container",
    onScrollComplete,
  });

  // Reseta a referência quando não há item selecionado
  useEffect(() => {
    if (!selectedItem) {
      lastSelectedKeyRef.current = null;
    }
  }, [selectedItem]);
}