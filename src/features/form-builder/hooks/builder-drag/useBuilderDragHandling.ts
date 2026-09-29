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

  // Guarda a última zona de drop detectada (id + appendAfter) para dar
  // histerese aos limiares geométricos em builderDndCollisionDetection —
  // sem isso, o pointer parado bem em cima da linha de 50%/30% de um card
  // (que é justamente onde ele fica quando o usuário segura perto da borda
  // pra pedir auto-scroll) faz a decisão "antes"/"depois" alternar a cada
  // frame, travando o placeholder num tremor entre as duas posições.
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

  // Log padronizado da zona detectada — antes só existia para o drag de
  // toolbox, então o drag de CONTENT (reordenar itens já existentes) não
  // aparecia no console de jeito nenhum, dificultando diagnosticar posição
  // errada/colisão estranha nesse caso especificamente.
  const logZone = (
    label: string,
    result: ReturnType<CollisionDetection>,
  ) => {
    if (!result || result.length === 0) {
      dbg(`${label}: sem collision`);
      return;
    }

    const detectedId = String(result[0].id);
    const parsed = parseBuilderDragId(detectedId);

    dbg(`${label}:`, {
      id: detectedId,
      type: parsed?.type,
      data: result[0].data,
    });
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
          dbg("Toolbox drag FORA do canvas - sem collision");
          lastZoneRef.current = null;
          return [];
        }

        // Se ESTÁ sobre o canvas, usa a detecção normal
        dbg("Toolbox drag DENTRO do canvas");
        const result = toolboxCollisionDetection(args, lastZoneRef.current);
        logZone("Collision Detectada (toolbox)", result);
        rememberZone(result);
        return result;
      }

      // SECTION: Aceita apenas outras seções
      if (activeParsed.type === "section") {
        const result = sectionCollisionDetection(args, activeParsed);
        logZone("Collision Detectada (section)", result);
        return result;
      }

      // CONTENT: Aceita outros conteúdos ou seções vazias
      if (activeParsed.type === "content") {
        const result = contentCollisionDetection(
          args,
          activeParsed,
          lastZoneRef.current,
        );
        logZone("Collision Detectada (content)", result);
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
