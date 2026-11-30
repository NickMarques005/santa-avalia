import { useEffect, useMemo, useRef } from "react";
import { CollisionDetection, closestCenter, Modifier } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { parseBuilderDragId } from "../../helpers/builder/builderDnd.helpers";
import {
  contentCollisionDetection,
  sectionCollisionDetection,
  toolboxCollisionDetection,
  isOverCanvas,
  DropZoneHysteresis,
} from "../../helpers/builder/builderDndCollisionDetection.helpers";
import { BuilderCanvasRef } from "../../types/builder-drag.types";

/**
 * Helpers de drag and drop do builder: modifiers (vertical para seções/conteúdo), detecção de colisão
 * por tipo de elemento e limite do canvas para o drag vindo da toolbox.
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

  // Última zona de drop (id + appendAfter), usada como histerese nos limiares de builderDndCollisionDetection.
  // Sem ela, o ponteiro parado sobre a linha de 50%/30% de um card (onde fica quando o usuário segura perto
  // da borda para auto-scroll) alterna "antes"/"depois" a cada frame e o placeholder treme.
  const lastZoneRef = useRef<DropZoneHysteresis | null>(null);

  // Zera a histerese sempre que um novo drag começa (ou o anterior termina)
  // para não herdar viés de uma posição de um drag anterior sem relação.
  useEffect(() => {
    lastZoneRef.current = null;
  }, [currentActiveId]);

  const rememberZone = (result: ReturnType<CollisionDetection>) => {
    if (result && result.length > 0) {
      lastZoneRef.current = {
        id: String(result[0].id),
        appendAfter: (result[0].data as { appendAfter?: boolean } | undefined)
          ?.appendAfter,
      };
    } else {
      lastZoneRef.current = null;
    }
  };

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
          lastZoneRef.current = null;
          return [];
        }

        // Se ESTÁ sobre o canvas, usa a detecção normal
        const result = toolboxCollisionDetection(args, lastZoneRef.current);
        rememberZone(result);
        return result;
      }

      // SECTION: Aceita apenas outras seções
      if (activeParsed.type === "section") {
        const result = sectionCollisionDetection(args, activeParsed);
        return result;
      }

      // CONTENT: Aceita outros conteúdos ou seções vazias
      if (activeParsed.type === "content") {
        const result = contentCollisionDetection(
          args,
          activeParsed,
          lastZoneRef.current,
        );
        rememberZone(result);
        return result;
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
