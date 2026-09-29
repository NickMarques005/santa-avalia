import { ClientRect, CollisionDetection, closestCenter } from "@dnd-kit/core";
import { BuilderDragParsedId } from "@/features/form-builder/types/builder-drag.types";
import { parseBuilderDragId } from "./builderDnd.helpers";

const DEBUG = true;

const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[Collision-GoogleForms]", ...args);
};

type CollisionArgs = Parameters<CollisionDetection>[0];
type DroppableContainer = CollisionArgs["droppableContainers"][number];

// Última zona detectada (id do droppable + se é "depois" dele) — usada para
// aplicar histerese (ver `resolveSideWithHysteresis` abaixo).
export interface DropZoneHysteresis {
  id: string;
  appendAfter?: boolean;
}

interface ResolveDropZoneOptions {
  // Ids de droppables "content:*" que devem ser ignorados na detecção
  // (usado para excluir o próprio item sendo arrastado do cálculo).
  excludeContentIds?: Set<string>;
  // Última zona escolhida no frame anterior do MESMO drag — usada para dar
  // histerese aos limiares geométricos abaixo (ver `resolveSideWithHysteresis`).
  previous?: DropZoneHysteresis | null;
}

// Banda de histerese (em px) ao redor de um limiar geométrico (linha de
// 50% de um card, ou a linha de 30%/70% do último card da seção).
//
// IMPORTANTE: sem essa banda, um limiar é uma linha de espessura zero — se o
// pointer parar bem em cima dela (o que acontece com muita frequência: é
// exatamente ali que o usuário PARA de mover o mouse para pedir auto-scroll,
// perto da borda de um card), qualquer tremor de sub-pixel do mouse ou
// pequeníssima correção de rect entre frames faz a decisão alternar entre
// "antes" e "depois" a cada novo frame — cada alternância troca o
// placeholder de lugar, o que trava visualmente o drag ("indeciso" entre
// renderizar em cima ou embaixo do card). Dando uma banda "pegajosa" ao
// redor do limiar (a decisão só muda quando o pointer atravessa o limiar E
// sai da banda do lado oposto) resolve isso sem precisar reescrever a
// lógica de colisão em si.
const HYSTERESIS_BAND_RATIO = 0.12;
const HYSTERESIS_MIN_PX = 6;
const HYSTERESIS_MAX_PX = 18;

const getHysteresisBand = (height: number): number =>
  Math.min(HYSTERESIS_MAX_PX, Math.max(HYSTERESIS_MIN_PX, height * HYSTERESIS_BAND_RATIO));

/**
 * Decide entre o lado "baixo" (pointerY < threshold) e o lado "alto" de um
 * limiar, dando preferência ao lado escolhido no frame anterior para essa
 * MESMA fronteira — só flipa quando o pointer atravessa o limiar por uma
 * margem (`band`) no sentido contrário ao estado atual.
 */
const resolveSideWithHysteresis = (
  pointerY: number,
  threshold: number,
  band: number,
  wasLowSide: boolean | undefined,
): boolean => {
  if (wasLowSide === true) return pointerY < threshold + band;
  if (wasLowSide === false) return pointerY < threshold - band;
  return pointerY < threshold;
};

/**
 * Núcleo geométrico compartilhado por toolbox e content dragging.
 *
 * Dado o Y do pointer e os droppables disponíveis, descobre:
 * 1. Em qual SEÇÃO o pointer está (baseado nos headers de seção)
 * 2. Dentro dela, se o alvo é "antes de um item", "seção vazia" ou
 *    "depois do último item" (zona de append/appendAfter)
 *
 * Extraído para ser reutilizado tanto por toolboxCollisionDetection quanto
 * por contentCollisionDetection, que precisavam da MESMA lógica de zona de
 * "append after" — antes disso, contentCollisionDetection usava um
 * closestCenter simplista que nunca conseguia expressar "depois do último
 * item da seção", o que impedia mover itens para o final de outra seção.
 */
const resolveSectionScopedDropZone = (
  pointerY: number,
  droppableContainers: DroppableContainer[],
  options: ResolveDropZoneOptions = {},
): ReturnType<CollisionDetection> => {
  const { excludeContentIds, previous } = options;

  const contentContainers = droppableContainers.filter(
    (c) =>
      String(c.id).startsWith("content:") &&
      !excludeContentIds?.has(String(c.id)),
  );

  const sectionContainers = droppableContainers.filter((c) =>
    String(c.id).startsWith("section:"),
  );

  const emptyContainers = droppableContainers.filter((c) =>
    String(c.id).startsWith("section-empty:"),
  );

  // Se só tem seções vazias, usa lógica geométrica para detectar qual seção está sob o cursor
  if (contentContainers.length === 0 && emptyContainers.length > 0) {
    dbg("Only empty sections - usando detecção geométrica");

    const emptySectionsWithRect = emptyContainers
      .map((container) => ({
        container,
        rect: container.rect.current as ClientRect | null,
        id: String(container.id),
      }))
      .filter((item) => item.rect !== null)
      .sort((a, b) => a.rect!.top - b.rect!.top);

    if (emptySectionsWithRect.length === 0) {
      dbg("Nenhuma seção vazia com rect válido");
      return [];
    }

    for (let i = 0; i < emptySectionsWithRect.length; i++) {
      const current = emptySectionsWithRect[i];
      const next = emptySectionsWithRect[i + 1];

      const sectionTop = current.rect!.top;
      const sectionBottom = next ? next.rect!.top : Infinity;

      if (pointerY >= sectionTop && pointerY < sectionBottom) {
        dbg("Seção vazia detectada:", current.id, {
          pointerY,
          sectionTop,
          sectionBottom,
        });
        return [{ id: current.container.id }];
      }
    }

    if (pointerY < emptySectionsWithRect[0].rect!.top) {
      dbg("Cursor acima de todas - retorna primeira seção vazia");
      return [{ id: emptySectionsWithRect[0].container.id }];
    }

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
    lastContentId?: string;
  }

  const sectionBoundaries: SectionBoundary[] = [];

  allItems.forEach((item, index) => {
    if (item.type !== "section") return;

    const parsed = parseBuilderDragId(String(item.container.id));
    if (parsed?.type !== "section") return;

    const sectionId = parsed.sectionId;
    const sectionTop = item.rect!.top;

    const nextSectionIndex = allItems.findIndex(
      (nextItem, nextIdx) => nextIdx > index && nextItem.type === "section",
    );

    const sectionBottom =
      nextSectionIndex !== -1 ? allItems[nextSectionIndex].rect!.top : Infinity;

    const contentsOfThisSection = allItems.filter((it, idx) => {
      if (it.type !== "content") return false;
      if (idx <= index) return false;
      if (nextSectionIndex !== -1 && idx >= nextSectionIndex) return false;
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

  const currentSection = sectionBoundaries.find(
    (boundary) => pointerY >= boundary.top && pointerY < boundary.bottom,
  );

  if (!currentSection) {
    // IMPORTANTE: "não encontrado" pode significar DUAS coisas opostas —
    // pointer ANTES da primeira seção (ex.: arrastando pra cima, perto do
    // topo do canvas, com o título do form ainda visível — o que também é
    // exatamente a zona que aciona o auto-scroll do dnd-kit) ou pointer
    // DEPOIS da última. O código só tratava o segundo caso e sempre caía no
    // fallback da ÚLTIMA seção — então, ao arrastar pra cima, o alvo
    // "saltava" do topo pro fim do form e voltava a cada frame de
    // auto-scroll, cada salto trocando o placeholder de lugar (loop que
    // chegava a estourar "Maximum update depth exceeded").
    const firstBoundary = sectionBoundaries[0];

    if (firstBoundary && pointerY < firstBoundary.top) {
      dbg("Pointer acima da primeira seção - alvo é o início dela");
      const firstSectionContents = allItems.filter((item) => {
        if (item.type !== "content") return false;
        const parsed = parseBuilderDragId(String(item.container.id));
        return (
          parsed?.type === "content" &&
          parsed.sectionId === firstBoundary.sectionId
        );
      });
      const firstContent = firstSectionContents[0];

      if (firstContent) {
        return [{ id: firstContent.container.id }];
      }

      return [{ id: `section-empty:${firstBoundary.sectionId}` }];
    }

    dbg("Pointer abaixo de todas as seções - fallback para a última");
    const lastBoundary = sectionBoundaries[sectionBoundaries.length - 1];
    if (lastBoundary) {
      if (lastBoundary.lastContentId) {
        dbg("Fallback: append after last content of last section");
        return [
          { id: lastBoundary.lastContentId, data: { appendAfter: true } },
        ];
      } else {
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
   */
  const lastContentIndex = contentsInSection.length - 1;

  for (let i = 0; i < contentsInSection.length; i++) {
    const current = contentsInSection[i];
    const rect = current.rect!;
    const currentId = String(current.container.id);
    const isLastInSection = i === lastContentIndex;
    const band = getHysteresisBand(rect.height);
    const isSameTargetAsBefore = previous?.id === currentId;

    if (isLastInSection) {
      const beforeThreshold = rect.top + rect.height * 0.3;
      const wasBeforeThisItem = isSameTargetAsBefore
        ? previous?.appendAfter !== true
        : undefined;
      const stayBefore = resolveSideWithHysteresis(
        pointerY,
        beforeThreshold,
        band,
        wasBeforeThisItem,
      );

      if (stayBefore) {
        dbg(
          "Insert BEFORE last content (top 30%, com histerese):",
          currentId,
        );
        return [{ id: current.container.id }];
      }

      dbg(
        "Append AFTER last content (bottom 70%+, com histerese):",
        currentId,
      );
      return [{ id: current.container.id, data: { appendAfter: true } }];
    } else {
      const center = rect.top + rect.height / 2;
      // Histerese "pegajosa" nos dois sentidos: se no frame anterior já
      // estávamos em "antes deste item", precisa passar do centro + banda
      // pra soltar; se estávamos em qualquer outro alvo, precisa passar do
      // centro - banda pra "capturar" este item — isso é o que impede o
      // placeholder de alternar entre o card acima e abaixo quando o
      // pointer para bem em cima da linha de 50%.
      const wasBeforeThisItem = isSameTargetAsBefore
        ? previous?.appendAfter !== true
        : false;
      const stayBefore = resolveSideWithHysteresis(
        pointerY,
        center,
        band,
        wasBeforeThisItem,
      );

      if (stayBefore) {
        dbg(`Insert BEFORE content ${i} (com histerese):`, currentId);
        return [{ id: current.container.id }];
      }
    }
  }

  const lastContent = contentsInSection[lastContentIndex];
  if (lastContent) {
    dbg(
      "Far below last content - append after:",
      String(lastContent.container.id),
    );
    return [{ id: lastContent.container.id, data: { appendAfter: true } }];
  }

  return [];
};

export const toolboxCollisionDetection = (
  args: Parameters<CollisionDetection>[0],
  previous?: DropZoneHysteresis | null,
): ReturnType<CollisionDetection> => {
  const { droppableContainers, pointerCoordinates } = args;

  if (!pointerCoordinates) {
    return closestCenter(args);
  }

  const pointerY = pointerCoordinates.y;
  const containers = Array.from(droppableContainers.values());

  // PRIORIDADE 1: Detecta lixeira (trash-can)
  const trashCanContainer = containers.find(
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

  const result = resolveSectionScopedDropZone(pointerY, containers, {
    previous,
  });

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
  const { active, droppableContainers, pointerCoordinates } = args;

  if (activeParsed?.type !== "section") {
    return closestCenter(args);
  }

  if (!pointerCoordinates) {
    return closestCenter(args);
  }

  const pointerY = pointerCoordinates.y;
  const activeId = String(active.id);

  // FILTRO: Apenas HEADERS de seção (ignora footers completamente) — e
  // exclui o header da PRÓPRIA seção sendo arrastada. Enquanto arrastado,
  // esse header colapsa pro BuilderDropIndicator (ver BuilderSectionCard),
  // então seu rect fica minúsculo — incluí-lo aqui fazia `center` ficar
  // colado no `top` original da seção, distorcendo pra qual vizinho o
  // ponteiro resolvia perto do slot de origem.
  const sectionHeaderContainers = Array.from(
    droppableContainers.values(),
  ).filter((container) => {
    if (String(container.id) === activeId) return false;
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
 * COLLISION DETECTION PARA REORDENAÇÃO/MOVIMENTO DE CONTENT
 *
 * Usa a mesma lógica de zonas por seção do toolbox (incluindo a zona de
 * "append after" no final de uma seção).
 *
 * IMPORTANTE: o próprio item sendo arrastado NÃO é excluído da detecção
 * (era excluído antes — ver histórico abaixo). Ele participa normalmente da
 * lista de candidatos, com seu rect original (medido antes do drag
 * começar, já que a seção arrasta com MeasuringStrategy.BeforeDragging).
 *
 * Por quê: o handle de arrastar fica no TOPO do card, então no primeiro
 * frame do drag o pointer está sempre bem acima do centro do próprio card —
 * ou seja, a zona geométrica naturalmente resolve para "antes de mim mesmo"
 * (sem-op, ghost fica parado). Quando o item ativo era excluído da lista,
 * esse "antes de mim mesmo" não existia como opção: o pointer (ainda parado
 * sobre o próprio card) já caía na zona do PRÓXIMO item da seção, fazendo o
 * ghost pular para a posição do vizinho antes mesmo do mouse se mover — o
 * "o ghost não mantém a posição inicial" reportado. Soltar sobre o próprio
 * item já é tratado como no-op em handleDragEnd (activeId === overIdLocal).
 */
export const contentCollisionDetection = (
  args: Parameters<CollisionDetection>[0],
  activeParsed: BuilderDragParsedId,
  previous?: DropZoneHysteresis | null,
): ReturnType<CollisionDetection> => {
  const { droppableContainers, pointerCoordinates } = args;

  if (activeParsed?.type !== "content") {
    return closestCenter(args);
  }

  if (!pointerCoordinates) {
    return closestCenter(args);
  }

  const pointerY = pointerCoordinates.y;
  const containers = Array.from(droppableContainers.values());

  return resolveSectionScopedDropZone(pointerY, containers, { previous });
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
