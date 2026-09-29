import { RefObject, useEffect, useRef, useState } from "react";

// Campos nativamente editáveis: o gesto de marquee nunca deve interceptar
// clique/arrasto neles, senão o navegador perde a chance de posicionar o
// caret ou fazer seleção nativa de texto dentro do campo
const TEXT_EDIT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

// Auto-scroll nas bordas: distância (em px) da borda do container a partir da
// qual o scroll começa a rodar, e velocidade máxima (px/frame) quando o
// ponteiro está bem colado na borda (ou além dela).
const EDGE_SCROLL_THRESHOLD = 50;
const EDGE_SCROLL_MAX_SPEED = 18;

export interface MarqueeSelectionRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface UseMarqueeSelectionOptions {
  containerRef: RefObject<HTMLElement | null>; // container que hospeda o gesto e serve de referência de coordenadas
  itemSelector: string; // seletor CSS dos itens selecionáveis dentro do container
  getItemId: (element: HTMLElement) => string | null; // extrai o id de um item a partir do elemento encontrado
  onSelectionChange: (ids: string[], additive: boolean) => void; // chamado ao soltar o botão, com os ids que caem dentro do retângulo
  disabled?: boolean;
  minDragDistance?: number; // px mínimos de arrasto pra considerar um gesto de seleção (evita disparar num simples clique)
}

export interface UseMarqueeSelectionResult {
  rect: MarqueeSelectionRect | null; // retângulo atual em coordenadas do container (null quando não está selecionando)
  isSelecting: boolean;
}

// Lógica reutilizável de "Marquee Selection" (seleção por arrasto de
// retângulo) — agnóstica de domínio: qualquer feature que precise selecionar
// múltiplos itens arrastando o mouse pode reaproveitar esse hook, desde que
// forneça um container, um seletor de itens e como extrair o id de cada um.
export const useMarqueeSelection = (
  options: UseMarqueeSelectionOptions
): UseMarqueeSelectionResult => {
  const {
    containerRef,
    itemSelector,
    getItemId,
    onSelectionChange,
    disabled = false,
    minDragDistance = 4,
  } = options;

  const [rect, setRect] = useState<MarqueeSelectionRect | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const isSelectingRef = useRef(false);
  const additiveRef = useRef(false);
  // Última posição do ponteiro em coordenadas de tela (clientX/Y) — usada
  // pelo loop de auto-scroll pra saber se ele ainda está perto da borda
  // mesmo quando o mouse fica parado (o scroll continua rodando sozinho).
  const lastClientPosRef = useRef<{ x: number; y: number } | null>(null);
  const autoScrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || disabled) return;

    // Converte coordenadas de tela para coordenadas locais do container,
    // considerando o scroll atual (o container rola, o retângulo precisa
    // acompanhar a posição real do conteúdo, não só a viewport visível)
    const toLocalPoint = (clientX: number, clientY: number) => {
      const containerRect = container.getBoundingClientRect();
      return {
        x: clientX - containerRect.left + container.scrollLeft,
        y: clientY - containerRect.top + container.scrollTop,
      };
    };

    const getLocalPoint = (event: PointerEvent) =>
      toLocalPoint(event.clientX, event.clientY);

    const computeRect = (
      start: { x: number; y: number },
      current: { x: number; y: number }
    ): MarqueeSelectionRect => ({
      left: Math.min(start.x, current.x),
      top: Math.min(start.y, current.y),
      width: Math.abs(current.x - start.x),
      height: Math.abs(current.y - start.y),
    });

    const isPastDragThreshold = (r: MarqueeSelectionRect) =>
      r.width > minDragDistance || r.height > minDragDistance;

    // Recalcula o retângulo a partir da última posição conhecida do
    // ponteiro. Precisa existir separado do handlePointerMove porque o
    // auto-scroll dispara scroll (e portanto muda a posição local) mesmo
    // quando o mouse está parado colado na borda.
    const updateRectFromLastPointer = () => {
      if (!startRef.current || !lastClientPosRef.current) return;

      const current = toLocalPoint(
        lastClientPosRef.current.x,
        lastClientPosRef.current.y
      );
      const newRect = computeRect(startRef.current, current);

      if (!isSelectingRef.current && isPastDragThreshold(newRect)) {
        isSelectingRef.current = true;
        setIsSelecting(true);
      }

      setRect(newRect);
    };

    // Auto-scroll de borda: enquanto o gesto de marquee está ativo, se o
    // ponteiro estiver perto (ou além) do topo/base do container, rola o
    // container automaticamente — mesmo sem o mouse se mexer — igual ao
    // comportamento padrão de seleção por arrasto em listas longas.
    const runAutoScroll = () => {
      autoScrollRafRef.current = requestAnimationFrame(runAutoScroll);

      if (!startRef.current || !lastClientPosRef.current) return;

      const containerRect = container.getBoundingClientRect();
      const { y: clientY } = lastClientPosRef.current;

      const distanceFromTop = clientY - containerRect.top;
      const distanceFromBottom = containerRect.bottom - clientY;

      let delta = 0;
      if (distanceFromTop < 0) {
        delta = -EDGE_SCROLL_MAX_SPEED;
      } else if (distanceFromTop < EDGE_SCROLL_THRESHOLD) {
        delta = -EDGE_SCROLL_MAX_SPEED * (1 - distanceFromTop / EDGE_SCROLL_THRESHOLD);
      } else if (distanceFromBottom < 0) {
        delta = EDGE_SCROLL_MAX_SPEED;
      } else if (distanceFromBottom < EDGE_SCROLL_THRESHOLD) {
        delta = EDGE_SCROLL_MAX_SPEED * (1 - distanceFromBottom / EDGE_SCROLL_THRESHOLD);
      }

      if (delta === 0) return;

      const maxScrollTop = container.scrollHeight - container.clientHeight;
      const nextScrollTop = Math.min(
        Math.max(container.scrollTop + delta, 0),
        maxScrollTop
      );
      if (nextScrollTop === container.scrollTop) return;

      container.scrollTop = nextScrollTop;
      updateRectFromLastPointer();
    };

    const stopAutoScroll = () => {
      if (autoScrollRafRef.current !== null) {
        cancelAnimationFrame(autoScrollRafRef.current);
        autoScrollRafRef.current = null;
      }
      lastClientPosRef.current = null;
    };

    const finalizeSelection = (finalRect: MarqueeSelectionRect) => {
      const containerRect = container.getBoundingClientRect();
      const candidates =
        container.querySelectorAll<HTMLElement>(itemSelector);
      const ids: string[] = [];

      candidates.forEach((element) => {
        const elementRect = element.getBoundingClientRect();
        const left =
          elementRect.left - containerRect.left + container.scrollLeft;
        const top =
          elementRect.top - containerRect.top + container.scrollTop;
        const right = left + elementRect.width;
        const bottom = top + elementRect.height;

        const intersects =
          left < finalRect.left + finalRect.width &&
          right > finalRect.left &&
          top < finalRect.top + finalRect.height &&
          bottom > finalRect.top;

        if (!intersects) return;

        const id = getItemId(element);
        if (id) ids.push(id);
      });

      onSelectionChange(ids, additiveRef.current);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!startRef.current) return;

      lastClientPosRef.current = { x: event.clientX, y: event.clientY };

      const current = getLocalPoint(event);
      const newRect = computeRect(startRef.current, current);

      if (!isSelectingRef.current && isPastDragThreshold(newRect)) {
        isSelectingRef.current = true;
        setIsSelecting(true);
      }

      setRect(newRect);
    };

    const stopSelecting = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      document.body.style.removeProperty("user-select");
      stopAutoScroll();
      startRef.current = null;
      isSelectingRef.current = false;
      setIsSelecting(false);
      setRect(null);
    };

    const handlePointerUp = (event: PointerEvent) => {
      const start = startRef.current;
      if (start) {
        const current = getLocalPoint(event);
        const finalRect = computeRect(start, current);
        if (isPastDragThreshold(finalRect)) {
          finalizeSelection(finalRect);
        }
      }
      stopSelecting();
    };

    // O container é o próprio elemento com overflow/scroll (scrollbar nativa
    // não é um elemento filho separado), então arrastar/clicar na scrollbar
    // dispara pointerdown com target === container, indistinguível de um
    // clique vazio no canvas. Sem esse filtro, rolar pela scrollbar é lido
    // como um gesto de marquee e zera a seleção atual ao soltar o botão.
    const isScrollbarClick = (event: PointerEvent) => {
      if (event.target !== container) return false;

      const containerRect = container.getBoundingClientRect();
      const scrollbarWidth = containerRect.width - container.clientWidth;
      const scrollbarHeight = containerRect.height - container.clientHeight;

      const offsetX = event.clientX - containerRect.left;
      const offsetY = event.clientY - containerRect.top;

      if (scrollbarWidth > 0 && offsetX >= container.clientWidth) return true;
      if (scrollbarHeight > 0 && offsetY >= container.clientHeight) return true;
      return false;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return; // só botão esquerdo do mouse
      if (isScrollbarClick(event)) return; // clique/arrasto na scrollbar nativa: não é gesto de marquee

      const target = event.target as HTMLElement;
      if (target.closest(itemSelector)) return; // clique num item: não é gesto de marquee
      if (target.closest(TEXT_EDIT_SELECTOR)) return; // clique num campo editável: deixa o navegador tratar caret/seleção

      // Evita que o navegador inicie a seleção nativa de texto/imagem
      // (ficar azul, ghost de drag de imagem) enquanto arrastamos o marquee.
      // Não usamos event.preventDefault() aqui: isso bloquearia o blur nativo
      // do elemento focado (ex: título/descrição em edição perderiam o foco
      // ao clicar fora), que é o comportamento esperado de "clicar fora salva".
      document.body.style.userSelect = "none";

      startRef.current = getLocalPoint(event);
      lastClientPosRef.current = { x: event.clientX, y: event.clientY };
      additiveRef.current = event.shiftKey || event.ctrlKey || event.metaKey;

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      autoScrollRafRef.current = requestAnimationFrame(runAutoScroll);
    };

    container.addEventListener("pointerdown", handlePointerDown);

    return () => {
      container.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      document.body.style.removeProperty("user-select");
      stopAutoScroll();
    };
  }, [containerRef, itemSelector, getItemId, onSelectionChange, disabled, minDragDistance]);

  return { rect, isSelecting };
};

export default useMarqueeSelection;
