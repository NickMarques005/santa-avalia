import {
  useRef,
  useLayoutEffect,
  useEffect,
  useState,
  RefObject,
} from "react";

export interface UseAvailableSpaceArgs {
  containerSelector?: string;
  containerRef?: RefObject<HTMLElement>;
  offsetTop?: number;
  observeResize?: boolean;
  listenScroll?: boolean;
  relativeToContainer?: boolean;
}

/**
 * Resultado retornado pelo hook
 */
export interface AvailableSpace {
  height: number; // altura disponível em px
  width: number; // largura do elemento alvo (getBoundingClientRect().width)
  top: number; // top relativo à viewport (getBoundingClientRect().top)
  left: number; // left relativo à viewport
  bottom: number; // bottom relativo à viewport
  targetRef: RefObject<HTMLElement | null>; // ref que você deve aplicar ao elemento alvo
}

/**
 * Hook genérico para calcular espaço disponível para um componente dentro da viewport
 * ou relativo a um container. Reutilizável para sidebars, toolbars, painéis, etc.
 */
export const useAvailableSpace = (
  opts: UseAvailableSpaceArgs = {}
): AvailableSpace => {
  const {
    containerSelector,
    containerRef,
    offsetTop = 0,
    observeResize = true,
    listenScroll = true,
    relativeToContainer = false,
  } = opts;

  // targetRef agora é RefObject<HTMLElement | null>
  const targetRef: RefObject<HTMLElement | null> = useRef<HTMLElement | null>(null);
  const localContainerRef = useRef<HTMLElement | null>(null);
  const [dimensions, setDimensions] = useState({
    height: 0,
    width: 0,
    top: 0,
    left: 0,
    bottom: 0,
  });

  // throttle via requestAnimationFrame para evitar recalculos em excesso
  const rafRef = useRef<number | null>(null);
  const scheduleCalculate = () => {
    if (rafRef.current != null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      calculate();
    });
  };

  const getContainerElement = (): HTMLElement | null => {
    if (containerRef && "current" in containerRef && containerRef.current) {
      return containerRef.current;
    }
    if (localContainerRef.current) return localContainerRef.current;
    if (targetRef.current && containerSelector) {
      return targetRef.current.closest(containerSelector) as HTMLElement | null;
    }
    return null;
  };

  const calculate = () => {
    const target = targetRef.current;
    if (!target) {
      // sem target, usa viewport full como fallback
      const vh = window.innerHeight - offsetTop;
      setDimensions((d) =>
        d.height === vh
          ? d
          : {
              height: Math.max(0, vh),
              width: window.innerWidth,
              top: 0,
              left: 0,
              bottom: window.innerHeight,
            }
      );
      return;
    }

    const rect = target.getBoundingClientRect();
    const container = getContainerElement();

    let availableHeight: number;

    if (container && relativeToContainer) {
      const cRect = container.getBoundingClientRect();
      availableHeight = Math.max(
        0,
        cRect.bottom - Math.max(cRect.top, 0) - offsetTop
      );
    } else {
      // default: altura disponível até bottom da viewport
      availableHeight = Math.max(0, window.innerHeight - rect.top - offsetTop);
    }

    const newState = {
      height: Math.max(0, availableHeight),
      width: rect.width,
      top: rect.top,
      left: rect.left,
      bottom: rect.bottom,
    };

    // só atualiza se mudou (evita re-renders desnecessários)
    setDimensions((prev) => {
      if (
        prev.height === newState.height &&
        prev.width === newState.width &&
        prev.top === newState.top &&
        prev.left === newState.left &&
        prev.bottom === newState.bottom
      ) {
        return prev;
      }
      return newState;
    });
  };

  // hook que resolve o containerSelector uma vez (se necessário)
  useLayoutEffect(() => {
    if (!containerRef && containerSelector && targetRef.current) {
      localContainerRef.current = targetRef.current.closest(
        containerSelector
      ) as HTMLElement | null;
    }
    // calcula na montagem
    calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerSelector, containerRef, targetRef.current]);

  // observa resize do container ou do target
  useEffect(() => {
    const container = getContainerElement();
    const target = targetRef.current;

    if (observeResize && typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => scheduleCalculate());
      if (container) ro.observe(container);
      if (target) ro.observe(target);
      return () => ro.disconnect();
    }

    return;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, containerSelector, observeResize]);

  // escuta resize global
  useEffect(() => {
    const onResize = () => scheduleCalculate();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // escuta scroll (capturing) se solicitado
  useEffect(() => {
    if (!listenScroll) return;

    const onScroll = () => scheduleCalculate();
    // true para capturar scroll em ancestrais
    window.addEventListener("scroll", onScroll, true);
    return () => window.removeEventListener("scroll", onScroll, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listenScroll]);

  // recalcula quando o elemento referenciado muda (por ex: ref mount)
  useLayoutEffect(() => {
    calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetRef.current]);

  // cleanup raf on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  return {
    height: dimensions.height,
    width: dimensions.width,
    top: dimensions.top,
    left: dimensions.left,
    bottom: dimensions.bottom,
    targetRef,
  };
};

export default useAvailableSpace;
