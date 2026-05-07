import { useMemo } from "react";
import { CollisionDetection, closestCenter, Modifier } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { parseBuilderDragId } from "../../helpers/builder/builderDnd.helpers";
import {
  contentCollisionDetection,
  sectionCollisionDetection,
  toolboxCollisionDetection,
  isOverCanvas,
} from "../../helpers/builder/builderDndCollisionDetection.helpers";
import { BuilderCanvasRef } from "../../types/builder-drag.types";

const DEBUG = true;

// Logger condicional para debug de drag and drop
const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[Builder-DND]", ...args);
};

/**
 * Hook que retorna helpers para drag and drop do builder
 *
 * Responsabilidades:
 * - Modifiers condicionais (vertical para sections/content)
 * - Collision detection por tipo de elemento
 * - Canvas boundary detection para toolbox drag
 */
export const useBuilderDragHandling = (
  currentActiveId: string,
  canvasRef: BuilderCanvasRef | null,
) => {
  // Modifier condicional: itens da toolbox sem restrição,
  // seções/conteúdo apenas vertical
  const modifiers = useMemo(() => {
    if (!currentActiveId) return [];

    const conditionalVerticalRestriction: Modifier = (args) => {
      const parsed = parseBuilderDragId(currentActiveId);
      // Toolbox pode se mover livremente, outros só verticalmente
      if (parsed?.type === "toolbox") {
        return args.transform;
      }
      return restrictToVerticalAxis(args);
    };

    return [conditionalVerticalRestriction];
  }, [currentActiveId]);

  // COLLISION DETECTION

  // Collision detection inteligente baseado no tipo de elemento sendo arrastado
  const collisionDetection: CollisionDetection = useMemo(() => {
    return (args) => {
      const { active, pointerCoordinates } = args;

      if (!active) return closestCenter(args);

      const activeParsed = parseBuilderDragId(String(active.id));
      if (!activeParsed) return closestCenter(args);

      // TOOLBOX: Verifica canvas boundaries PRIMEIRO
      if (activeParsed.type === "toolbox") {
        // Pega o rect do canvas
        const canvasRect = canvasRef?.current?.getBoundingClientRect() ?? null;

        // Verifica se o cursor está sobre o canvas
        const overCanvas = isOverCanvas(pointerCoordinates, canvasRect);

        // Se NÃO está sobre o canvas, retorna array vazio (sem collision)
        if (!overCanvas) {
          dbg("Toolbox drag FORA do canvas - sem collision");
          return [];
        }

        // Se ESTÁ sobre o canvas, usa a detecção normal
        dbg("Toolbox drag DENTRO do canvas");
        const result = toolboxCollisionDetection(args);

        // Log da drop zone detectada
        if (result && result.length > 0) {
          const detectedId = String(result[0].id);
          const parsed = parseBuilderDragId(detectedId);

          if (parsed) {
            dbg("Collision Detectada:", {
              id: detectedId,
              type: parsed.type,
              data: result[0].data,
            });
          }
        }

        return result;
      }

      // SECTION: Aceita apenas outras seções
      if (activeParsed.type === "section") {
        return sectionCollisionDetection(args, activeParsed);
      }

      // CONTENT: Aceita outros conteúdos ou seções vazias
      if (activeParsed.type === "content") {
        return contentCollisionDetection(args, activeParsed);
      }

      // Fallback para detecção padrão
      return closestCenter(args);
    };
  }, [canvasRef]);

  return {
    modifiers,
    collisionDetection,
  };
};
