import { ClientRect, CollisionDetection, closestCenter } from "@dnd-kit/core";
import { BuilderDragParsedId } from "@/features/form-builder/types/builder-drag.types";
import { parseBuilderDragId } from "./builderDnd.helpers";

const DEBUG = false;

const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[Collision-GoogleForms]", ...args);
};

export const toolboxCollisionDetection = (
  args: Parameters<CollisionDetection>[0],
): ReturnType<CollisionDetection> => {
  const { droppableContainers, pointerCoordinates } = args;

  if (!pointerCoordinates) {
    return closestCenter(args);
  }

  const pointerY = pointerCoordinates.y;

  // PRIORIDADE 1: Detecta lixeira (trash-can)
  const trashCanContainer = Array.from(droppableContainers.values()).find(
    (c) => String(c.id) === "drop-trash-can",
  );

  if (trashCanContainer && trashCanContainer.rect.current) {
    const rect = trashCanContainer.rect.current;
    const isOverTrashCan =
      pointerCoordinates.x >= rect.left &&
      pointerCoordinates.x <= rect.right &&
      pointerCoordinates.y >= rect.top &&
      pointerCoordinates.y <= rect.bottom;

    if (isOverTrashCan) {
      dbg("🗑️ OVER TRASH CAN!");
      return [
        { id: trashCanContainer.id, data: trashCanContainer.data.current },
      ];
    }
  }

  // Filtra containers por tipo
  const contentContainers = Array.from(droppableContainers.values()).filter(
    (c) => String(c.id).startsWith("content:"),
  );

  const sectionContainers = Array.from(droppableContainers.values()).filter(
    (c) => String(c.id).startsWith("section:"),
  );

  const emptyContainers = Array.from(droppableContainers.values()).filter((c) =>
    String(c.id).startsWith("section-empty:"),
  );

  // Se só tem seções vazias, usa lógica geométrica para detectar qual seção está sob o cursor
  if (contentContainers.length === 0 && emptyContainers.length > 0) {
    dbg("Only empty sections - usando detecção geométrica");

    // Mapeia seções vazias com seus rects
    const emptySectionsWithRect = emptyContainers
      .map((container) => ({
        container,
        rect: container.rect.current as ClientRect | null,
        id: String(container.id),
      }))
      .filter((item) => item.rect !== null)
      .sort((a, b) => a.rect!.top - b.rect!.top); // Ordena verticalmente

    if (emptySectionsWithRect.length === 0) {
      dbg("Nenhuma seção vazia com rect válido");
      return [];
    }

    // Para cada seção vazia, calcula seus limites verticais
    for (let i = 0; i < emptySectionsWithRect.length; i++) {
      const current = emptySectionsWithRect[i];
      const next = emptySectionsWithRect[i + 1];

      const sectionTop = current.rect!.top;
      // O limite inferior é o topo da próxima seção (ou infinito se for a última)
      const sectionBottom = next ? next.rect!.top : Infinity;

      // Verifica se o cursor está dentro desta seção
      if (pointerY >= sectionTop && pointerY < sectionBottom) {
        dbg("Seção vazia detectada:", current.id, {
          pointerY,
          sectionTop,
          sectionBottom,
        });
        return [{ id: current.container.id }];
      }
    }

    // Fallback: se o cursor está acima de todas, retorna a primeira
    if (pointerY < emptySectionsWithRect[0].rect!.top) {
      dbg("Cursor acima de todas - retorna primeira seção vazia");
      return [{ id: emptySectionsWithRect[0].container.id }];
    }

    // Fallback: se o cursor está abaixo de todas, retorna a última
    dbg("Cursor abaixo de todas - retorna última seção vazia");
    const lastEmpty = emptySectionsWithRect[emptySectionsWithRect.length - 1];
    return [{ id: lastEmpty.container.id }];
  }

  // Combina sections + contents e ordena verticalmente
  const allItems = [
    ...contentContainers.map((c) => ({
      container: c,
      type: "content" as const,
    })),
    ...sectionContainers.map((c) => ({
      container: c,
      type: "section" as const,
    })),
  ]
    .map((item) => ({
      ...item,
      rect: item.container.rect.current as ClientRect | null,
    }))
    .filter((item) => item.rect !== null)
    .sort((a, b) => a.rect!.top - b.rect!.top);

  if (allItems.length === 0) {
    dbg("No items with rects");
    return [];
  }

  /**
   * PASSO 1: Identifica em qual SEÇÃO o pointer está
   */
  interface SectionBoundary {
    sectionId: string;
    top: number;
    bottom: number;
    lastContentId?: string; // ID do último content desta seção
  }

  const sectionBoundaries: SectionBoundary[] = [];

  allItems.forEach((item, index) => {
    if (item.type !== "section") return;

    const parsed = parseBuilderDragId(String(item.container.id));
    if (parsed?.type !== "section") return;

    const sectionId = parsed.sectionId;
    const sectionTop = item.rect!.top;

    // Encontra o PRÓXIMO section header
    const nextSectionIndex = allItems.findIndex(
      (nextItem, nextIdx) => nextIdx > index && nextItem.type === "section",
    );

    const sectionBottom =
      nextSectionIndex !== -1 ? allItems[nextSectionIndex].rect!.top : Infinity;

    // Encontra o último content desta seção
    const contentsOfThisSection = allItems.filter((it, idx) => {
      if (it.type !== "content") return false;
      if (idx <= index) return false; // Deve estar após o header
      if (nextSectionIndex !== -1 && idx >= nextSectionIndex) return false; // Antes do próximo header
      const p = parseBuilderDragId(String(it.container.id));
      return p?.type === "content" && p.sectionId === sectionId;
    });

    const lastContent = contentsOfThisSection[contentsOfThisSection.length - 1];

    sectionBoundaries.push({
      sectionId,
      top: sectionTop,
      bottom: sectionBottom,
      lastContentId: lastContent ? String(lastContent.container.id) : undefined,
    });
  });

  // Identifica qual seção contém o pointer
  const currentSection = sectionBoundaries.find(
    (boundary) => pointerY >= boundary.top && pointerY < boundary.bottom,
  );

  if (!currentSection) {
    dbg("Pointer outside all sections - fallback to last");
    // Fallback: última seção vazia ou último content
    const lastBoundary = sectionBoundaries[sectionBoundaries.length - 1];
    if (lastBoundary) {
      if (lastBoundary.lastContentId) {
        // Retorna o último content com flag especial de "append after"
        dbg("Fallback: append after last content of last section");
        return [
          { id: lastBoundary.lastContentId, data: { appendAfter: true } },
        ];
      } else {
        // Seção vazia
        return [{ id: `section-empty:${lastBoundary.sectionId}` }];
      }
    }
    return [];
  }

  dbg("Current section:", currentSection.sectionId);

  /**
   * PASSO 2: Filtra contents DESTA seção
   */
  const contentsInSection = allItems.filter((item) => {
    if (item.type !== "content") return false;
    const parsed = parseBuilderDragId(String(item.container.id));
    return (
      parsed?.type === "content" &&
      parsed.sectionId === currentSection.sectionId
    );
  });

  dbg("Contents in section:", contentsInSection.length);

  // Se seção vazia
  if (contentsInSection.length === 0) {
    const emptyId = `section-empty:${currentSection.sectionId}`;
    dbg("Section empty:", emptyId);
    return [{ id: emptyId }];
  }

  /**
   * PASSO 3: Lógica geométrica com ZONA DE APPEND SUAVE
   *
   * Para cada content (exceto o último):
   * - Zona superior (até o centro) → Insert before
   * - Zona inferior → Continua verificando próximo card
   *
   * Para o ÚLTIMO content da seção:
   * - Zona superior PEQUENA (primeiros 30% do card) → Insert before
   * - Zona inferior GRANDE (70% restantes + ilimitado abaixo) → Append after
   *
   * Isso cria uma transição suave e evita flickering entre before/after
   */
  const lastContentIndex = contentsInSection.length - 1;

  for (let i = 0; i < contentsInSection.length; i++) {
    const current = contentsInSection[i];
    const rect = current.rect!;
    const isLastInSection = i === lastContentIndex;

    if (isLastInSection) {
      // ÚLTIMO CONTENT: zona de "before" reduzida para apenas 30% do topo
      const beforeThreshold = rect.top + rect.height * 0.3;

      if (pointerY < beforeThreshold) {
        dbg(
          "Insert BEFORE last content (top 30%):",
          String(current.container.id),
        );
        return [{ id: current.container.id }];
      }

      // 70% restantes + tudo abaixo = append after
      dbg(
        "Append AFTER last content (bottom 70%+):",
        String(current.container.id),
      );
      return [{ id: current.container.id, data: { appendAfter: true } }];
    } else {
      // CONTENT NORMAL (não é o último): usa o centro como divisor
      const center = rect.top + rect.height / 2;

      if (pointerY < center) {
        dbg(`Insert BEFORE content ${i}:`, String(current.container.id));
        return [{ id: current.container.id }];
      }

      // ZONA INFERIOR: continua o loop para próximo content
    }
  }

  /**
   * PASSO 4: Fallback improvável (não deve chegar aqui após o fix)
   * Mantido por segurança
   */
  const lastContent = contentsInSection[lastContentIndex];
  if (lastContent) {
    dbg(
      "Far below last content - append after:",
      String(lastContent.container.id),
    );
    return [{ id: lastContent.container.id, data: { appendAfter: true } }];
  }

  // Fallback improvável
  return [];
};

/**
 * COLLISION DETECTION CORRIGIDA PARA SECTIONS
 *
 * 1. Apenas HEADERS de seção são considerados droppable zones
 * 2. Detecção baseada em posição vertical relativa aos headers
 * 3. Drop sempre acontece ENTRE seções completas
 *
 * COMPORTAMENTO:
 * - Cursor acima do centro de um header → insere ANTES dessa seção
 * - Cursor abaixo do centro de um header → insere APÓS essa seção
 * - Isso garante que o drop indicator apareça apenas entre seções completas
 */
export const sectionCollisionDetection = (
  args: Parameters<CollisionDetection>[0],
  activeParsed: BuilderDragParsedId,
): ReturnType<CollisionDetection> => {
  const { droppableContainers, pointerCoordinates } = args;

  if (activeParsed?.type !== "section") {
    return closestCenter(args);
  }

  if (!pointerCoordinates) {
    return closestCenter(args);
  }

  const pointerY = pointerCoordinates.y;

  // FILTRO: Apenas HEADERS de seção (ignora footers completamente)
  const sectionHeaderContainers = Array.from(
    droppableContainers.values(),
  ).filter((container) => {
    const containerParsed = parseBuilderDragId(String(container.id));
    return containerParsed?.type === "section"; // Apenas headers
  });

  if (sectionHeaderContainers.length === 0) {
    dbg("Nenhum header de seção disponível para colisão");
    return [];
  }

  // Mapeia headers com seus rects e ordena verticalmente
  const headersWithRect = sectionHeaderContainers
    .map((container) => {
      const parsed = parseBuilderDragId(String(container.id))!;
      return {
        id: String(container.id),
        sectionId: parsed.sectionId,
        rect: container.rect.current as ClientRect | null,
        container,
      };
    })
    .filter((item) => item.rect !== null)
    .sort((a, b) => a.rect!.top - b.rect!.top);

  if (headersWithRect.length === 0) {
    dbg("Nenhum header com rect válido");
    return [];
  }

  dbg("📍 Detecção de colisão de seção:", {
    pointerY,
    totalHeaders: headersWithRect.length,
  });

  /**
   * LÓGICA DE DETECÇÃO:
   *
   * Para cada header (exceto o último):
   * - Se cursor está na metade superior → retorna esse header (insere ANTES)
   * - Se cursor está na metade inferior → continua para o próximo
   *
   * Para o ÚLTIMO header:
   * - Sempre retorna ele (tanto para inserir antes quanto depois)
   */
  for (let i = 0; i < headersWithRect.length; i++) {
    const current = headersWithRect[i];
    const next = headersWithRect[i + 1];
    const rect = current.rect!;
    const center = rect.top + rect.height / 2;

    // Caso especial: ÚLTIMO header
    if (!next) {
      dbg(`Último header detectado: ${current.id}`);
      return [{ id: current.id }];
    }

    // METADE SUPERIOR: insere ANTES deste header
    if (pointerY < center) {
      dbg(`Inserir ANTES do header: ${current.id} (acima do centro)`);
      return [{ id: current.id }];
    }

    // METADE INFERIOR: verifica se está antes do próximo header
    const nextHeaderTop = next.rect!.top;
    if (pointerY < nextHeaderTop) {
      // Cursor está entre este header e o próximo → retorna o PRÓXIMO
      dbg(`Inserir ANTES do próximo header: ${next.id} (entre headers)`);
      return [{ id: next.id }];
    }

    // Continua para o próximo header
  }

  // Fallback: retorna o último header (improvável chegar aqui)
  const lastHeader = headersWithRect[headersWithRect.length - 1];
  dbg(`Fallback: último header ${lastHeader.id}`);
  return [{ id: lastHeader.id }];
};

/**
 * Collision detection para reordenação/movimento de CONTENT
 */
export const contentCollisionDetection = (
  args: Parameters<CollisionDetection>[0],
  activeParsed: BuilderDragParsedId,
): ReturnType<CollisionDetection> => {
  const { droppableContainers } = args;

  if (activeParsed?.type !== "content") {
    return closestCenter(args);
  }

  const validContainers = Array.from(droppableContainers.values()).filter(
    (container) => {
      const containerId = String(container.id);
      const containerParsed = parseBuilderDragId(containerId);

      return (
        containerId.startsWith("section-empty:") ||
        containerParsed?.type === "content"
      );
    },
  );

  return closestCenter({ ...args, droppableContainers: validContainers });
};

/**
 * Helper para detectar se o drag overlay está sobre o canvas
 */
export const isOverCanvas = (
  pointerCoordinates: { x: number; y: number } | null,
  canvasRect: ClientRect | null,
): boolean => {
  if (!pointerCoordinates || !canvasRect) {
    return false;
  }

  const margin = 40;
  const expandedRect = {
    top: canvasRect.top - margin,
    bottom: canvasRect.bottom + margin,
    left: canvasRect.left - margin,
    right: canvasRect.right + margin,
  };

  return (
    pointerCoordinates.x >= expandedRect.left &&
    pointerCoordinates.x <= expandedRect.right &&
    pointerCoordinates.y >= expandedRect.top &&
    pointerCoordinates.y <= expandedRect.bottom
  );
};
