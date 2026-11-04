import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { useResponsive } from "@app/contexts/global/ui/ResponsiveContext";

interface UseProjectsCarouselParams {
  itemsLength: number;
}

// Fração da largura visível que o arrasto (somado à projeção da velocidade de
// soltura) precisa percorrer para trocar de página
const SWIPE_DISTANCE_RATIO = 0.18;
// Quanto da velocidade de soltura (em segundos) entra na projeção do arrasto
const SWIPE_VELOCITY_WEIGHT = 0.15;

// Quase criticamente amortecida: desliza e assenta sem "quicar"
const PAGE_SPRING = {
  type: "spring",
  stiffness: 280,
  damping: 32,
  mass: 0.9,
} as const;

// Carrossel paginado movido por transform (framer-motion). A página ativa é o
// estado e a fonte da verdade: botões, arrasto e foco por teclado só pedem
// "ir para a página N", e o contador/botões do header derivam dela. Isso
// evita derivar a página do scrollLeft — que travava na última página quando
// ela é parcial (o scroll chega no limite antes do primeiro item da página).
// O número de itens por página é fixo por breakpoint (--items-per-view,
// aplicado pelo componente), então não depende de layout já renderizado.
export const useProjectsCarousel = ({ itemsLength }: UseProjectsCarouselParams) => {
  const { isMobileDown, isTabletSmallDown, isTabletLargeDown, isLaptopDown } =
    useResponsive();
  const reduceMotion = useReducedMotion();

  const itemsPerView = useMemo(() => {
    if (isMobileDown) return 1;
    if (isTabletSmallDown) return 2;
    if (isTabletLargeDown) return 3;
    if (isLaptopDown) return 4;
    return 5;
  }, [isMobileDown, isTabletSmallDown, isTabletLargeDown, isLaptopDown]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  // Deslocamento (px) de cada página; a última é limitada ao fim do conteúdo
  const pageOffsetsRef = useRef<number[]>([0]);
  const pageRef = useRef(0);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const isDraggingRef = useRef(false);
  const draggedRef = useRef(false);

  const x = useMotionValue(0);
  const [page, setPage] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pageCount = Math.max(1, Math.ceil(itemsLength / itemsPerView));
  const activePage = Math.min(page, pageCount - 1);

  const setItemRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      itemRefs.current[index] = el;
    },
    [],
  );

  const commitPage = useCallback((next: number) => {
    pageRef.current = next;
    setPage(next);
  }, []);

  const moveTo = useCallback(
    (offset: number, velocity = 0) => {
      animationRef.current?.stop();
      if (reduceMotion) {
        x.set(-offset);
        return;
      }
      animationRef.current = animate(x, -offset, { ...PAGE_SPRING, velocity });
    },
    [x, reduceMotion],
  );

  const goToPage = useCallback(
    (target: number, velocity = 0) => {
      const next = Math.min(Math.max(0, target), pageCount - 1);
      commitPage(next);
      moveTo(pageOffsetsRef.current[next] ?? 0, velocity);
    },
    [pageCount, commitPage, moveTo],
  );

  const scrollByDirection = useCallback(
    (direction: 1 | -1) => goToPage(pageRef.current + direction),
    [goToPage],
  );

  // Recalcula os limites e reposiciona sem animação (resize, troca de
  // breakpoint, mudança na quantidade de itens). Usa getBoundingClientRect
  // só por diferenças entre elementos, que não dependem do transform atual.
  const measure = useCallback(() => {
    const track = trackRef.current;
    const items = itemRefs.current;
    const first = items[0];
    const last = items[itemsLength - 1];
    if (!track || !first || !last) return;

    const trackRect = track.getBoundingClientRect();
    const firstLeft = first.getBoundingClientRect().left;
    const max = Math.max(
      0,
      Math.round(last.getBoundingClientRect().right - trackRect.left - trackRect.width),
    );

    const offsets = Array.from({ length: pageCount }, (_, p) => {
      const item = items[p * itemsPerView];
      if (!item) return max;
      return Math.min(Math.round(item.getBoundingClientRect().left - firstLeft), max);
    });

    pageOffsetsRef.current = offsets;
    setMaxOffset(max);

    const current = Math.min(pageRef.current, pageCount - 1);
    if (current !== pageRef.current) commitPage(current);

    if (!isDraggingRef.current) {
      animationRef.current?.stop();
      x.set(-(offsets[current] ?? 0));
    }
  }, [itemsLength, itemsPerView, pageCount, commitPage, x]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure, itemsLength]);

  const handleDragStart = useCallback(() => {
    animationRef.current?.stop();
    isDraggingRef.current = true;
    draggedRef.current = true;
    setIsDragging(true);
  }, []);

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const width = trackRef.current?.clientWidth ?? 0;
      const projected = info.offset.x + info.velocity.x * SWIPE_VELOCITY_WEIGHT;
      const threshold = width * SWIPE_DISTANCE_RATIO;

      // Sempre uma página por gesto, igual aos botões
      let target = pageRef.current;
      if (projected <= -threshold) target += 1;
      else if (projected >= threshold) target -= 1;

      isDraggingRef.current = false;
      setIsDragging(false);
      goToPage(target, info.velocity.x);

      // O click sintético do navegador chega logo após o pointerup, ainda com
      // o flag ligado; só depois liberamos os cliques nos cards
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 0);
    },
    [goToPage],
  );

  const handleClickCapture = useCallback((e: React.MouseEvent) => {
    if (draggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  // O viewport é overflow: clip (não rola), então o foco por Tab num item fora
  // da tela não o revela sozinho: leva o carrossel até a página dele.
  const handleFocusCapture = useCallback(
    (e: React.FocusEvent) => {
      const track = trackRef.current;
      const index = itemRefs.current.findIndex((item) =>
        item?.contains(e.target as Node),
      );
      if (!track || index < 0) return;

      const trackRect = track.getBoundingClientRect();
      const rect = itemRefs.current[index]!.getBoundingClientRect();
      const isVisible =
        rect.left >= trackRect.left - 1 && rect.right <= trackRect.right + 1;
      if (!isVisible) goToPage(Math.floor(index / itemsPerView));
    },
    [itemsPerView, goToPage],
  );

  return {
    trackRef,
    x,
    setItemRef,
    itemsPerView,
    maxOffset,
    canDrag: pageCount > 1,
    canScrollLeft: activePage > 0,
    canScrollRight: activePage < pageCount - 1,
    isDragging,
    activePage,
    pageCount,
    goToPage,
    scrollByDirection,
    handleDragStart,
    handleDragEnd,
    handleClickCapture,
    handleFocusCapture,
  };
};
