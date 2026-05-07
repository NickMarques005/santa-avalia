import { useCallback, useEffect, useState } from "react";
import { RubricLevel } from "@/shared/types/features/form/form-scoring.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import RubricLevelDragOverlay from "../components/RubricLevelDragOverlay";

export interface UseRubricDragOverlayOptions {
  levels: RubricLevel[];
  themeColor: FormThemeColor;
  activeId: string | null;
}

export interface UseRubricDragOverlayReturn {
  renderDragOverlay: (level: RubricLevel) => React.ReactNode;
  getOverlayHeight: () => number;
}

/**
 * Hook simplificado para gerenciar o drag overlay.
 * Usa altura fixa baseada no estado de colapso do item ativo.
 */
export function useRubricDragOverlay({
  levels,
  themeColor,
  activeId,
}: UseRubricDragOverlayOptions): UseRubricDragOverlayReturn {
  const [overlayHeight, setOverlayHeight] = useState(72);

  // Atualiza altura quando activeId muda
  useEffect(() => {
    if (!activeId) {
      setOverlayHeight(72);
      return;
    }

    // Encontra o level ativo
    const activeLevel = levels.find((l) => l.id === activeId);
    if (!activeLevel) {
      setOverlayHeight(72);
      return;
    }

    // Altura fixa baseada no estado:
    // - Colapsado: 72px (apenas header)
    const COLLAPSED_HEIGHT = 72;

    // Como não temos acesso direto ao estado de colapso aqui,
    // vamos usar uma altura padrão conservadora
    setOverlayHeight(COLLAPSED_HEIGHT);
  }, [activeId, levels]);

  const getOverlayHeight = useCallback(() => overlayHeight, [overlayHeight]);

  const renderDragOverlay = useCallback(
    (level: RubricLevel) => {
      const index = levels.findIndex((l) => l.id === level.id);

      return (
        <RubricLevelDragOverlay
          level={level}
          index={index}
          themeColor={themeColor}
        />
      );
    },
    [levels, themeColor]
  );

  return {
    renderDragOverlay,
    getOverlayHeight,
  };
}