import { useEffect, useRef } from "react";
import { useDndContext } from "@dnd-kit/core";

// Hook que força recálculo dos rects do DnD Kit durante o drag

interface UseForceRectsUpdateOptions {
  /** Habilita logs detalhados no console */
  enableLogs?: boolean;
  /** Intervalo de atualização em ms (padrão: a cada frame via rAF) */
  updateInterval?: number;
}

export const useForceRectsUpdate = (
  activeId: string | null,
  options: UseForceRectsUpdateOptions = {},
) => {
  const { enableLogs = false, updateInterval } = options;
  const dndContext = useDndContext();
  const animationFrameId = useRef<number | null>(null);
  const intervalId = useRef<NodeJS.Timeout | null>(null);
  const updateCount = useRef(0);

  useEffect(() => {
    const log = (...args: any[]) => {
      if (enableLogs) {
        console.log("[useForceRectsUpdate]", ...args);
      }
    };

    // Se não está arrastando, cancela qualquer update pendente
    if (!activeId) {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
      if (intervalId.current !== null) {
        clearInterval(intervalId.current);
        intervalId.current = null;
      }
      if (updateCount.current > 0) {
        log(`❌ Drag finalizado após ${updateCount.current} atualizações`);
        updateCount.current = 0;
      }
      return;
    }

    if (!dndContext?.droppableContainers) {
      log("⚠️ dndContext.droppableContainers não disponível!");
      return;
    }

    log("🎯 Iniciando sistema de atualização contínua de rects");
    log(`📦 Total inicial de containers: ${dndContext.droppableContainers.size}`);

    /**
     * Função que recalcula TODOS os rects dos containers
     */
    const updateAllRects = () => {
      if (!dndContext?.droppableContainers) return;

      const containers = dndContext.droppableContainers;
      const totalContainers = containers.size;
      let updatedCount = 0;
      let errorCount = 0;

      containers.forEach((container) => {
        const containerId = String(container.id);
        
        try {
          // Verifica se o node ainda existe no DOM
          if (!container.node.current) {
            return;
          }

          // Força recálculo do rect
          const newRect = container.node.current.getBoundingClientRect();

          // Atualiza o cache interno do DnD Kit
          if (container.rect.current) {
            const oldTop = container.rect.current.top;
            const newTop = newRect.top;
            const changed = Math.abs(oldTop - newTop) > 0.5;

            container.rect.current = newRect;
            
            if (changed && updateCount.current === 0) {
              // Log apenas na primeira atualização que detecta mudanças
              log(`  ♻️ ${containerId}: ${oldTop.toFixed(0)}px → ${newTop.toFixed(0)}px (Δ ${(newTop - oldTop).toFixed(0)}px)`);
            }

            updatedCount++;
          }
        } catch (error) {
          errorCount++;
          if (enableLogs && updateCount.current === 0) {
            console.error(`  ❌ Erro ao atualizar ${containerId}:`, error);
          }
        }
      });

      updateCount.current++;

      // Log apenas na primeira atualização
      if (updateCount.current === 1) {
        log(`✅ Primeira atualização concluída!`);
        log(`📊 Atualizados: ${updatedCount}/${totalContainers}`);
        if (errorCount > 0) {
          log(`⚠️ Erros: ${errorCount}`);
        }
      }
    };

    // Estratégia 1: Atualização via requestAnimationFrame (a cada frame)
    if (!updateInterval) {
      const tick = () => {
        updateAllRects();
        animationFrameId.current = requestAnimationFrame(tick);
      };

      animationFrameId.current = requestAnimationFrame(tick);
      log("🔄 Modo: requestAnimationFrame (a cada frame)");
    } 
    // Estratégia 2: Atualização via interval (mais controlado)
    else {
      updateAllRects(); // Primeira atualização imediata
      intervalId.current = setInterval(updateAllRects, updateInterval);
      log(`🔄 Modo: setInterval (a cada ${updateInterval}ms)`);
    }

    // Cleanup
    return () => {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
      if (intervalId.current !== null) {
        clearInterval(intervalId.current);
        intervalId.current = null;
      }
    };
  }, [activeId, dndContext, enableLogs, updateInterval]);
};