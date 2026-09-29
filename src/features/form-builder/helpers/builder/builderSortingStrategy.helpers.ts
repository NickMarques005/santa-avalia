import type { RefObject } from "react";
import type { ClientRect } from "@dnd-kit/core";
import type { SortingStrategy } from "@dnd-kit/sortable";
import { CONTENT_GHOST_HEIGHT, SECTION_GHOST_HEIGHT, OverData } from "@/features/form-builder/types/builder-drag.types";

const DEBUG = true;
const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[Builder-DND][SortStrategy]", ...args);
};

const defaultScale = { scaleX: 1, scaleY: 1 };

const isStaticBuilderItem = (id: string | undefined): boolean =>
  !id ||
  id.startsWith("section:") ||
  id.startsWith("section-footer:") ||
  id.startsWith("section-empty:");

const isContentBuilderItem = (id: string | undefined): boolean =>
  !!id && id.startsWith("content:");

const isSectionBuilderItem = (id: string | undefined): boolean =>
  !!id && id.startsWith("section:");

const getBuilderItemSectionId = (id: string | undefined): string | null =>
  id ? (id.split(":")[1] ?? null) : null;

/**
 * Réplica de `verticalListSortingStrategy` (@dnd-kit/sortable), com uma
 * diferença: headers de seção, footers de seção e marcadores de seção vazia
 * nunca recebem transform.
 *
 * MOTIVAÇÃO: o SortableContext do builder usa UM único array flat
 * (`allBuilderItemIds`) contendo headers, contents, footers e marcadores de
 * TODAS as seções misturados (ver BuilderFormMappingProvider). A estratégia
 * padrão do dnd-kit desloca TODO item cujo índice esteja entre activeIndex e
 * overIndex pela altura do item ativo — o que inclui headers/footers de
 * seções pelas quais o drag passa. Como o reorder de fato (moveContent /
 * moveContentToSection) NUNCA move headers/footers, esse deslocamento visual
 * não correspondia ao resultado real do drop, produzindo espaços/saltos
 * estranhos durante o drag — mais visíveis quanto maior a diferença de
 * altura entre o item arrastado e os headers/footers "fantasmas" deslocados.
 *
 * Aqui, apenas itens do tipo "content" (cards de questão/texto/imagem)
 * participam do deslocamento; headers/footers/empty-markers ficam parados.
 *
 * SIM, headers/footers/marcadores DE FATO ocupam uma posição no array/índice
 * (ver `allMappedBuilderItems`) — eles só não recebem `transform`. Isso tem
 * uma consequência direta em `getVerticalItemGap` abaixo: o vizinho
 * imediato (`rects[index-1]`/`rects[index+1]`) de um content item às vezes É
 * um header/footer, e o espaçamento visual ao redor de um header/footer
 * normalmente é DIFERENTE do espaçamento entre dois cards de conteúdo — usar
 * esse valor como "gap" introduzia um erro de alguns pixels no deslocamento
 * exatamente nos casos mais visíveis (primeiro/último item de uma seção,
 * bem onde o usuário mais tenta soltar um item).
 */
export const createBuilderSortingStrategy = (
  itemIds: string[],
  // Ref (não state) pra não recriar a estratégia a cada drag-over — ver
  // comentário em BuilderDndProvider sobre por que essa função precisa
  // manter identidade estável durante todo o drag.
  overDataRef: RefObject<OverData | null>,
  // Ref com a altura REAL (pré-colapso) do item ativo, capturada em
  // handleDragStart — necessária pra seções (ver reflowDelta abaixo), já
  // que ao contrário de content items elas NÃO têm uma altura de ghost
  // constante conhecida de antemão (variam com showSectionBadge/conteúdo).
  activeRealHeightRef: RefObject<number | null>,
): SortingStrategy => {
  return ({ activeIndex, activeNodeRect: fallbackActiveRect, index, rects, overIndex }) => {
    const activeNodeRect = rects[activeIndex] ?? fallbackActiveRect;

    if (!activeNodeRect) {
      dbg("Sem activeNodeRect - abortando (retorna null)", {
        activeIndex,
        index,
      });
      return null;
    }

    // O ghost de um content item (BuilderDropBackground, ver
    // BuilderContentItemBaseCard) tem SEMPRE altura fixa CONTENT_GHOST_HEIGHT
    // enquanto está sendo arrastado — independente da altura real do card.
    // Por isso o deslocamento aplicado aos vizinhos (e a posição do próprio
    // ghost, abaixo) precisa usar essa MESMA altura fixa, e não
    // `activeNodeRect.height` (a altura real, medida pelo dnd-kit ANTES do
    // card colapsar para o ghost) — senão o espaço aberto na lista (fixo,
    // 120px) e o quanto os vizinhos se deslocam (baseado na altura real,
    // podendo ser bem maior) ficam dessincronizados, reproduzindo o mesmo
    // bug que já foi corrigido uma vez nesse fluxo.
    //
    // SEÇÕES TAMBÉM colapsam pra um ghost de tamanho fixo — pro
    // BuilderDropIndicator (`isSection`, ver BuilderSectionCard), NÃO pra um
    // clone da seção real — então precisam do mesmo tratamento. A diferença
    // pra content é que o measuring de seção usa `MeasuringStrategy.
    // WhileDragging` (ver BuilderDndProvider), então `activeNodeRect.height`
    // aqui já reflete o indicador colapsado (~SECTION_GHOST_HEIGHT), não a
    // altura real — por isso displacementHeight usa a constante (consistente
    // com o que está na tela) e reflowDelta (abaixo) usa a altura real
    // capturada à parte em `activeRealHeightRef` (medida ANTES do colapso).
    const activeId = itemIds[activeIndex];
    const isContentActive = isContentBuilderItem(activeId);
    const isSectionActive = isSectionBuilderItem(activeId);
    const displacementHeight = isContentActive
      ? CONTENT_GHOST_HEIGHT
      : isSectionActive
        ? SECTION_GHOST_HEIGHT
        : activeNodeRect.height;

    // COMPENSAÇÃO DE REFLOW REAL: diferente de um `transform` (que só pinta,
    // não afeta o fluxo do documento), o ghost do content ITEM realmente
    // encolhe a caixa do próprio elemento (de volta à altura real quando
    // solto — ver BuilderContentItemBaseCard). Isso é um reflow DE VERDADE:
    // o navegador empurra todo irmão SEGUINTE no documento pra cima pela
    // diferença de altura, TODOS os frames do drag, independente de
    // activeIndex/overIndex — inclusive headers/footers, que abaixo
    // recebem {x:0,y:0} assumindo (corretamente, quando o ghost tinha a
    // altura real) que nada se moveu de verdade.
    //
    // `rects[i]` (usado em toda essa função) é o rect CONGELADO de ANTES do
    // drag começar (measuring: BeforeDragging) — ou seja, já representa a
    // posição "como se nada tivesse se movido". Precisamos then devolver
    // TODO item posicionado DEPOIS do ativo no array pra essa mesma posição
    // congelada, somando de volta a diferença que o reflow real tirou deles
    // — só então o resto da lógica (que já opera nesse espaço "congelado")
    // fica consistente com o que a tela realmente mostra.
    //
    // Itens ANTES do ativo nunca são afetados (encolher um elemento nunca
    // desloca o que vem ANTES dele no fluxo), por isso a baseline só entra
    // para `index > activeIndex`.
    const reflowDelta = isContentActive
      ? activeNodeRect.height - CONTENT_GHOST_HEIGHT
      : isSectionActive
        ? (activeRealHeightRef.current ?? activeNodeRect.height) - SECTION_GHOST_HEIGHT
        : 0;

    // CRUZANDO SEÇÕES: header/footer da seção de ORIGEM e da seção de DESTINO
    // precisam participar do deslocamento igual um content item — senão o
    // item fica "preso" na fronteira entre o footer de A e o header de B em
    // vez de abrir espaço DENTRO da seção de destino (é exatamente o footer
    // de A e o header/footer de B que ficam na faixa [activeIndex, overIndex]
    // quando o drag atravessa seções). Headers/footers de seções que o drag
    // apenas "sobrevoa" no caminho (nem origem, nem destino) continuam
    // estáticos — mesmo motivo do comentário no topo do arquivo.
    const overId = itemIds[overIndex];
    const originSectionId = isContentActive
      ? getBuilderItemSectionId(activeId)
      : null;
    const destinationSectionId = isContentActive
      ? getBuilderItemSectionId(overId)
      : null;
    const isCrossSection =
      isContentActive &&
      !!originSectionId &&
      !!destinationSectionId &&
      originSectionId !== destinationSectionId;

    const isExemptFromStatic = (id: string | undefined): boolean => {
      if (!isCrossSection || !id) return false;
      const sectionId = getBuilderItemSectionId(id);
      return sectionId === originSectionId || sectionId === destinationSectionId;
    };

    // Y de deslocamento de um índice QUALQUER (exceto o próprio ativo — esse
    // tem sua própria fórmula logo abaixo, porque ele não desloca EM RELAÇÃO
    // a si mesmo, ele mira na posição do alvo). Extraído numa função porque
    // o cálculo do ghost do próprio item ativo (abaixo) também precisa saber
    // quanto o ITEM-ALVO (`overIndex`) se deslocou, pra encostar o ghost
    // logo depois dele no caso "appendAfter" (ver mais abaixo).
    const shiftYFor = (i: number): number => {
      const baseline = i > activeIndex ? reflowDelta : 0;

      if (isStaticBuilderItem(itemIds[i]) && !isExemptFromStatic(itemIds[i])) {
        return baseline;
      }

      if (i > activeIndex && i <= overIndex) {
        const gap = getVerticalItemGap(rects, itemIds, i, activeIndex, isExemptFromStatic);
        return baseline - displacementHeight - gap;
      }

      if (i < activeIndex && i >= overIndex) {
        const gap = getVerticalItemGap(rects, itemIds, i, activeIndex, isExemptFromStatic);
        return displacementHeight + gap;
      }

      return baseline;
    };

    if (index === activeIndex) {
      const overIndexRect = rects[overIndex];

      if (!overIndexRect) {
        dbg("Sem overIndexRect - abortando (retorna null)", {
          activeIndex,
          overIndex,
        });
        return null;
      }

      // `appendAfter` (calculado pela collision detection, ver
      // builderDndCollisionDetection.helpers.ts) significa "depois do ÚLTIMO
      // item da seção-alvo", não "no lugar dele". O dnd-kit não tem essa
      // noção — só nos dá `overIndex`, o índice do item-alvo, IGUAL tanto
      // pra "antes dele" quanto pra "depois dele". Sem tratar isso aqui, as
      // duas situações resolviam pro MESMO ghost na MESMA posição — o que
      // fica óbvio (e quebrado: às vezes só dá pra encaixar de um lado) numa
      // seção com um único item, já que aí é a ÚNICA forma de escolher entre
      // soltar antes ou depois dele.
      const appendAfter = overDataRef.current?.appendAfter === true;

      let y: number;

      if (appendAfter) {
        const targetShiftY = shiftYFor(overIndex);
        const targetNewBottom =
          overIndexRect.top + targetShiftY + overIndexRect.height;
        const gapAfterTarget = getVerticalItemGap(
          rects,
          itemIds,
          overIndex,
          activeIndex,
          isExemptFromStatic,
        );

        y = targetNewBottom + gapAfterTarget - activeNodeRect.top;

        dbg("Item ATIVO (ghost DEPOIS do alvo - appendAfter):", {
          activeId,
          overId: itemIds[overIndex],
          activeIndex,
          overIndex,
          targetShiftY,
          gapAfterTarget,
          y,
        });
      } else {
        y =
          activeIndex < overIndex
            ? overIndexRect.top +
              overIndexRect.height -
              (activeNodeRect.top + displacementHeight)
            : overIndexRect.top - activeNodeRect.top;

        dbg("Item ATIVO (ghost na posição de destino):", {
          activeId,
          overId: itemIds[overIndex],
          activeIndex,
          overIndex,
          activeNodeHeight: activeNodeRect.height,
          displacementHeight,
          y,
        });
      }

      return { x: 0, y, ...defaultScale };
    }

    const y = shiftYFor(index);

    const isBoundaryItem =
      index === activeIndex - 1 ||
      index === activeIndex + 1 ||
      index === overIndex - 1 ||
      index === overIndex ||
      index === overIndex + 1;

    if (isBoundaryItem) {
      dbg("Item na borda do deslocamento:", {
        id: itemIds[index],
        index,
        prevId: itemIds[index - 1],
        nextId: itemIds[index + 1],
        displacementHeight,
        y,
      });
    }

    return { x: 0, y, ...defaultScale };
  };
};

function getVerticalItemGap(
  rects: ClientRect[],
  itemIds: string[],
  index: number,
  activeIndex: number,
  isExemptFromStatic: (id: string | undefined) => boolean,
): number {
  const currentRect = rects[index];

  if (!currentRect) {
    return 0;
  }

  // Só usamos o vizinho imediato como fonte do "gap" quando ele também é um
  // content item OU um header/footer exempt (cross-section — ver
  // `isExemptFromStatic` acima: esse vizinho já participa do deslocamento
  // como se fosse content, então seu espaçamento real ao lado do item atual
  // é uma referência válida). Um header/footer verdadeiramente estático ao
  // lado tem espaçamento diferente do espaçamento content-a-content, então
  // usar o valor dele aqui é pior do que simplesmente não ter compensação
  // extra nesse lado (ver comentário no topo do arquivo).
  const previousId = itemIds[index - 1];
  const nextId = itemIds[index + 1];
  const previousRect =
    isStaticBuilderItem(previousId) && !isExemptFromStatic(previousId)
      ? undefined
      : rects[index - 1];
  const nextRect =
    isStaticBuilderItem(nextId) && !isExemptFromStatic(nextId)
      ? undefined
      : rects[index + 1];

  if (activeIndex < index) {
    return previousRect
      ? currentRect.top - (previousRect.top + previousRect.height)
      : nextRect
        ? nextRect.top - (currentRect.top + currentRect.height)
        : 0;
  }

  return nextRect
    ? nextRect.top - (currentRect.top + currentRect.height)
    : previousRect
      ? currentRect.top - (previousRect.top + previousRect.height)
      : 0;
}
