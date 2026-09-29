import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useResponsive } from "@app/contexts/global/ui/ResponsiveContext";

interface UseProjectsCarouselParams {
  itemsLength: number;
}

const DRAG_THRESHOLD = 8;
const EDGE_EPSILON = 2;

// Carrossel paginado: todos os itens têm a mesma largura (definida via
// --items-per-view, aplicada pelo componente) e a navegação sempre avança
// uma página inteira (itemsPerView itens). Isso evita o problema de itens
// com largura variável desalinhando o scroll e deixando o card em destaque
// cortado na borda. O número de itens por página é fixo por breakpoint —
// não é medido a partir do DOM, então não depende de layout já renderizado.
export const useProjectsCarousel = ({ itemsLength }: UseProjectsCarouselParams) => {
  const { isMobileDown, isTabletSmallDown, isTabletLargeDown, isLaptopDown } =
    useResponsive();

  const itemsPerView = useMemo(() => {
    if (isMobileDown) return 1;
    if (isTabletSmallDown) return 2;
    if (isTabletLargeDown) return 3;
    if (isLaptopDown) return 4;
    return 5;
  }, [isMobileDown, isTabletSmallDown, isTabletLargeDown, isLaptopDown]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragDistanceRef = useRef(0);
  const pointerStateRef = useRef<{ startX: number; startScroll: number } | null>(
    null,
  );
  const rafRef = useRef<number | null>(null);

  const pageCount = Math.max(1, Math.ceil(itemsLength / itemsPerView));

  const setItemRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      itemRefs.current[index] = el;
    },
    [],
  );

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);

    const items = itemRefs.current;
    let idx = 0;
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (!item || item.offsetLeft > el.scrollLeft + EDGE_EPSILON) break;
      idx = i;
    }
    setActivePage(Math.floor(idx / itemsPerView));
  }, [itemsPerView]);

  const handleScroll = useCallback(() => {
    if (rafRef.current != null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateState();
    });
  }, [updateState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateState();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateState);

    const ro = new ResizeObserver(() => updateState());
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateState);
      ro.disconnect();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [updateState, handleScroll, itemsLength, itemsPerView]);

  const scrollToPage = useCallback(
    (page: number) => {
      const el = trackRef.current;
      const clampedPage = Math.min(Math.max(0, page), pageCount - 1);
      const item = itemRefs.current[clampedPage * itemsPerView];
      if (!el || !item) return;
      el.scrollTo({ left: item.offsetLeft, behavior: "smooth" });
    },
    [itemsPerView, pageCount],
  );

  const scrollByDirection = useCallback(
    (direction: 1 | -1) => {
      scrollToPage(activePage + direction);
    },
    [activePage, scrollToPage],
  );

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointerStateRef.current = { startX: e.clientX, startScroll: el.scrollLeft };
    dragDistanceRef.current = 0;
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const state = pointerStateRef.current;
    const el = trackRef.current;
    if (!state || !el) return;
    const delta = e.clientX - state.startX;
    dragDistanceRef.current = Math.abs(delta);
    el.scrollLeft = state.startScroll - delta;
  }, []);

  const handlePointerUp = useCallback(
    (e?: React.PointerEvent) => {
      try {
        if (e && "pointerId" in e) {
          (e.target as Element).releasePointerCapture?.(e.pointerId);
        }
      } catch {
        /* ignore */
      }
      pointerStateRef.current = null;
      setIsDragging(false);
      updateState();
    },
    [updateState],
  );

  const handleItemClickCapture = useCallback((e: React.MouseEvent) => {
    if (dragDistanceRef.current > DRAG_THRESHOLD) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  return {
    trackRef,
    setItemRef,
    itemsPerView,
    canScrollLeft,
    canScrollRight,
    isDragging,
    activePage,
    pageCount,
    scrollToPage,
    scrollByDirection,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleItemClickCapture,
  };
};
