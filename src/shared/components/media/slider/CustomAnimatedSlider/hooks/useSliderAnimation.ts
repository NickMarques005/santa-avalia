import { useRef, useState, useEffect, useCallback } from "react";

interface UseSliderAnimationProps {
  itemWidth: number;
  gap: number;
  autoPlay: boolean;
  autoPlayInterval: number;
  loading: boolean;
  itemsLength: number;
  loadThrottleMs: number;
}

export const useSliderAnimation = ({
  itemWidth,
  gap,
  autoPlay,
  autoPlayInterval,
  loading,
  itemsLength,
  loadThrottleMs,
}: UseSliderAnimationProps) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const autoPlayTimerRef = useRef<number | null>(null);
  const observedElementsRef = useRef<WeakSet<Element>>(new WeakSet());

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragDistanceRef = useRef(0);
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());
  const pausedRef = useRef(false);

  // Loading throttle state
  const loadingTimerRef = useRef<number | null>(null);
  const loadingStartRef = useRef<number | null>(null);
  const [localLoadingVisible, setLocalLoadingVisible] = useState(false);

  const dragThreshold = 8;
  const itemFull = itemWidth + gap;

  // Calcula quais cards estão visíveis baseado na posição do scroll
  const calculateVisibleIndices = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return new Set<number>();

    const { scrollLeft, clientWidth } = slider;
    const visibleStart = scrollLeft;
    const visibleEnd = scrollLeft + clientWidth;

    const indices = new Set<number>();

    for (let i = 0; i < itemsLength; i++) {
      const itemStart = i * itemFull;
      const itemEnd = itemStart + itemWidth;

      // Card está pelo menos 50% visível
      const visibleWidth =
        Math.min(itemEnd, visibleEnd) - Math.max(itemStart, visibleStart);
      const visibilityRatio = visibleWidth / itemWidth;

      if (visibilityRatio > 0.5) {
        indices.add(i);
      }
    }

    return indices;
  }, [itemsLength, itemFull, itemWidth]);

  // Atualiza visibilidade
  const updateVisibility = useCallback(() => {
    const newIndices = calculateVisibleIndices();
    setVisibleIndices(newIndices);
  }, [calculateVisibleIndices]);

  // Atualiza estado dos botões de scroll
  const updateScrollButtons = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    requestAnimationFrame(() => {
      const { scrollLeft, scrollWidth, clientWidth } = slider;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(
        scrollWidth > clientWidth + 5 &&
          scrollLeft < scrollWidth - clientWidth - 5,
      );
    });
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const slider = sliderRef.current;
      if (!slider) return;
      const maxIndex = Math.max(0, itemsLength - 1);
      const clampedIndex = Math.min(Math.max(0, Math.round(index)), maxIndex);
      const left = Math.max(0, clampedIndex * itemFull);
      slider.scrollTo({ left, behavior: "smooth" });
    },
    [itemFull, itemsLength],
  );

  // Navega por "pagina": quantos itens cabem inteiros na viewport atual,
  // nunca menos que 1. Isso evita pular cards em telas menores, onde
  // itemFull * 2 fixo podia jogar o destino no meio de um card ou pular
  // um card inteiro sem o usuario conseguir ve-lo passar.
  const scrollByDirection = useCallback(
    (direction: number) => {
      const slider = sliderRef.current;
      if (!slider) return;

      const itemsPerView = Math.max(
        1,
        Math.floor(slider.clientWidth / itemFull),
      );

      const currentIndex = Math.round(slider.scrollLeft / itemFull);
      const targetIndex = currentIndex + itemsPerView * direction;

      scrollToIndex(targetIndex);
    },
    [itemFull, scrollToIndex],
  );

  // Pointer events para drag + scroll
  const pointerStateRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
  } | null>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    const slider = sliderRef.current;
    if (!slider) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointerStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: slider.scrollLeft,
    };
    dragDistanceRef.current = 0;
    setIsDragging(true);
    pausedRef.current = true;
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      const state = pointerStateRef.current;
      const slider = sliderRef.current;
      if (!state || !state.active || !slider) return;
      const delta = e.clientX - state.startX;
      dragDistanceRef.current = Math.abs(delta);
      slider.scrollLeft = state.startScroll - delta;
      updateScrollButtons();
      updateVisibility();
    },
    [updateScrollButtons, updateVisibility],
  );

  const handlePointerUp = useCallback(
    (e?: React.PointerEvent | PointerEvent) => {
      const slider = sliderRef.current;
      const state = pointerStateRef.current;
      if (!state || !slider) {
        pointerStateRef.current = null;
        setIsDragging(false);
        pausedRef.current = false;
        return;
      }

      const current = slider.scrollLeft;
      const nearest = Math.round(current / itemFull);
      scrollToIndex(nearest);

      try {
        if (e && "pointerId" in e)
          (e.target as Element).releasePointerCapture?.(e.pointerId);
      } catch (err) {
        console.error(err);
      }

      const dragged = dragDistanceRef.current;
      pointerStateRef.current = null;
      setIsDragging(false);
      setTimeout(() => {
        pausedRef.current = false;
      }, 120);

      return dragged;
    },
    [itemFull, scrollToIndex],
  );

  const handleItemClick = useCallback((e: React.MouseEvent) => {
    if (dragDistanceRef.current > dragThreshold) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  // Inicializa observer de visibilidade dos cards, que atualiza o estado de visibilidade
  useEffect(() => {
    const root = sliderRef.current;
    if (!root) return;

    observerRef.current?.disconnect();
    observedElementsRef.current = new WeakSet();

    observerRef.current = new IntersectionObserver(
      () => {
        // Apenas atualiza se não estiver arrastando
        if (!isDragging) {
          updateVisibility();
        }
      },
      {
        root,
        threshold: [0.5],
        rootMargin: "0px",
      },
    );

    return () => observerRef.current?.disconnect();
  }, [itemsLength, isDragging, updateVisibility]);

  // Registra um elemento para ser observado pelo IntersectionObserver
  const registerElement = useCallback((el: HTMLElement | null) => {
    if (!observerRef.current || !el) return;
    if (!observedElementsRef.current.has(el)) {
      observerRef.current.observe(el);
      observedElementsRef.current.add(el);
    }
  }, []);

  // Scroll + resize listeners para atualizar botões de scroll e visibilidade
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const onScroll = () => {
      updateScrollButtons();
      updateVisibility();
    };

    slider.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => {
      updateScrollButtons();
      updateVisibility();
    });
    ro.observe(slider);

    // Inicialização
    const raf = requestAnimationFrame(() => {
      updateScrollButtons();
      updateVisibility();
    });

    return () => {
      slider.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [itemsLength, loading, updateScrollButtons, updateVisibility]);

  // Hover pause: pausa autoplay quando o mouse entra no slider, retoma quando sai.
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const onEnter = () => (pausedRef.current = true);
    const onLeave = () => (pausedRef.current = false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Loading throttle: garante que o estado de loading seja visível por pelo menos loadThrottleMs milissegundos, mesmo que a prop loading mude rapidamente.
  useEffect(() => {
    // Limpa timer de loading se houver
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }

    if (loading) {
      // Inicia timer caso o carregamento esteja ativo
      loadingStartRef.current = Date.now();
      setLocalLoadingVisible(true);
      return;
    }

    if (loadingStartRef.current) {
      const elapsed = Date.now() - loadingStartRef.current;
      const remain = Math.max(0, loadThrottleMs - elapsed);

      if (remain <= 0) {
        // Se o tempo mínimo já passou, esconde imediatamente
        setLocalLoadingVisible(false);
        loadingStartRef.current = null;
      } else {
        loadingTimerRef.current = window.setTimeout(() => {
          setLocalLoadingVisible(false);
          loadingTimerRef.current = null;
          loadingStartRef.current = null;
        }, remain);
      }
    } else {
      setLocalLoadingVisible(false);
    }

    return () => {
      if (loadingTimerRef.current) {
        window.clearTimeout(loadingTimerRef.current);
        loadingTimerRef.current = null;
      }
    };
  }, [loading, loadThrottleMs]);

  // Autoplay: se habilitado, rola automaticamente para a direita a cada autoPlayInterval milissegundos, a menos que o usuário esteja arrastando ou o mouse esteja sobre o slider.
  useEffect(() => {
    if (!autoPlay || loading || itemsLength === 0) return;
    if (autoPlayTimerRef.current) {
      window.clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    autoPlayTimerRef.current = window.setInterval(() => {
      if (!pausedRef.current && !isDragging) scrollByDirection(1);
    }, autoPlayInterval);

    return () => {
      if (autoPlayTimerRef.current)
        window.clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    };
  }, [
    autoPlay,
    autoPlayInterval,
    loading,
    itemsLength,
    isDragging,
    scrollByDirection,
  ]);

  return {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    isDragging,
    visibleIndices,
    scrollByDirection,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleItemClick,
    registerElement,
    localLoadingVisible,
  };
};
