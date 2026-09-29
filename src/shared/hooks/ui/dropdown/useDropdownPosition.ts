import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  RefObject,
} from "react";

type Placement = "bottom" | "top" | "auto";
type Position = { top: number; left: number; width: number };

interface Options {
  preferredPlacement?: Placement;
  margin?: number;
  maxWidth?: number;
  matchTriggerWidth?: boolean;
  maxHeight?: number;
}

function round(n: number) {
  return Math.round(n);
}

export function useDropdownPosition(
  triggerRef: RefObject<HTMLElement | null>,
  dropdownRef: RefObject<HTMLElement | null>,
  active: boolean = false,
  marginOrOptions: number | Options = 8,
  maybeOptions: Options = {},
) {
  const defaultOpts: Options = {
    preferredPlacement: "auto",
    margin: 8,
    maxWidth: 420,
    matchTriggerWidth: false,
    maxHeight: Infinity,
  };

  const options: Options =
    typeof marginOrOptions === "number"
      ? { ...defaultOpts, ...maybeOptions, margin: marginOrOptions }
      : { ...defaultOpts, ...marginOrOptions };

  const {
    preferredPlacement,
    margin = 8,
    maxWidth = 420,
    matchTriggerWidth = false,
    maxHeight: callerMaxHeight,
  } = options;

  const [position, setPosition] = useState<Position>({
    top: 0,
    left: 0,
    width: 0,
  });
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");
  const [computedMaxHeight, setComputedMaxHeight] = useState<
    number | undefined
  >(undefined);

  const lastRef = useRef({
    top: 0,
    left: 0,
    width: 0,
    placement: "bottom" as "top" | "bottom",
    maxHeight: undefined as number | undefined,
  });
  const rafRef = useRef<number | null>(null);

  const update = useCallback(() => {
    const trigger = triggerRef?.current;
    const dropdown = dropdownRef?.current;
    if (!trigger || !dropdown) return;

    const trigRect = trigger.getBoundingClientRect();

    const vw = Math.max(
      document.documentElement.clientWidth,
      window.innerWidth || 0,
    );
    const vh = Math.max(
      document.documentElement.clientHeight,
      window.innerHeight || 0,
    );

    const contentHeight = Math.max(
      0,
      dropdown.scrollHeight || dropdown.offsetHeight || 0,
    );

    // Largura já resolvida pelo CSS (width: max-content + max-width no
    // dropdown) — aqui só lê o resultado renderizado, nunca escreve um
    // valor derivado dele de volta na largura do elemento.
    const renderedWidth =
      dropdown.getBoundingClientRect().width || trigRect.width;
    const desiredWidth = matchTriggerWidth
      ? trigRect.width
      : Math.min(renderedWidth, maxWidth, Math.max(80, vw - margin * 2));

    let left = round(trigRect.left);
    if (left + desiredWidth + margin > vw) {
      left = Math.max(margin, round(vw - desiredWidth - margin));
    }
    if (left < margin) left = margin;

    const spaceBelow = Math.max(0, vh - trigRect.bottom - margin);
    const spaceAbove = Math.max(0, trigRect.top - margin);

    let chosenPlacement: "bottom" | "top" = "bottom";
    if (preferredPlacement === "top") chosenPlacement = "top";
    else if (preferredPlacement === "bottom") chosenPlacement = "bottom";
    else {
      chosenPlacement =
        spaceBelow >= contentHeight || spaceBelow >= spaceAbove
          ? "bottom"
          : "top";
    }

    let available = chosenPlacement === "bottom" ? spaceBelow : spaceAbove;
    if (contentHeight > available) {
      if (chosenPlacement === "bottom" && spaceAbove > spaceBelow) {
        chosenPlacement = "top";
        available = spaceAbove;
      } else if (chosenPlacement === "top" && spaceBelow > spaceAbove) {
        chosenPlacement = "bottom";
        available = spaceBelow;
      }
    }

    const usableViewportSpace = Math.max(
      0,
      Math.min(available, vh - margin * 2),
    );
    let desiredHeight = Math.min(
      contentHeight,
      callerMaxHeight ?? Infinity,
      usableViewportSpace,
    );
    if (desiredHeight <= 0) {
      desiredHeight = Math.min(
        callerMaxHeight ?? vh - margin * 2,
        Math.max(80, vh - margin * 2),
      );
    }

    const finalMaxHeight =
      contentHeight > desiredHeight ? Math.round(desiredHeight) : undefined;

    let top: number;
    if (chosenPlacement === "bottom") {
      top = round(trigRect.bottom + margin);
      const maxTop = vh - (finalMaxHeight ?? contentHeight) - margin;
      if (top > maxTop) top = Math.max(margin, round(maxTop));
    } else {
      top = round(trigRect.top - (finalMaxHeight ?? contentHeight) - margin);
      if (top < margin) top = margin;
    }

    const next = {
      top: round(top),
      left: round(left),
      width: round(desiredWidth),
    };

    const prev = lastRef.current;
    const changed =
      prev.top !== next.top ||
      prev.left !== next.left ||
      prev.width !== next.width ||
      prev.placement !== chosenPlacement ||
      prev.maxHeight !== finalMaxHeight;

    if (changed) {
      lastRef.current = {
        top: next.top,
        left: next.left,
        width: next.width,
        placement: chosenPlacement,
        maxHeight: finalMaxHeight,
      };
      setPlacement(chosenPlacement);
      setPosition(next);
      setComputedMaxHeight(finalMaxHeight);
    }
  }, [
    triggerRef,
    dropdownRef,
    preferredPlacement,
    margin,
    maxWidth,
    matchTriggerWidth,
    callerMaxHeight,
  ]);

  useLayoutEffect(() => {
    if (!active) return;

    // Chamado direto (sem rAF) — precisa rodar de forma síncrona dentro do
    // próprio layout effect pra posicionar o dropdown antes do primeiro
    // paint. Agendar via requestAnimationFrame adiava esse cálculo pro
    // frame seguinte, então o navegador chegava a pintar um frame com o
    // dropdown na posição inicial (top/left 0) no canto superior esquerdo
    // antes de reposicionar.
    update();

    let ro: ResizeObserver | null = null;
    let roTrigger: ResizeObserver | null = null;

    try {
      if (typeof ResizeObserver !== "undefined" && dropdownRef?.current) {
        ro = new ResizeObserver(() => {
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(() => update());
        });
        ro.observe(dropdownRef.current);
      }
    } catch (err) {
      console.warn("Erro ao observar trigger de dropdown: ", err);
    }

    try {
      if (typeof ResizeObserver !== "undefined" && triggerRef?.current) {
        roTrigger = new ResizeObserver(() => {
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(() => update());
        });
        roTrigger.observe(triggerRef.current);
      }
    } catch (err) {
      console.warn("Erro ao observar trigger de dropdown: ", err);
    }

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => update());
    };
    const onResize = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => update());
    };

    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      if (ro && dropdownRef.current) ro.unobserve(dropdownRef.current);
      if (roTrigger && triggerRef.current)
        roTrigger.unobserve(triggerRef.current);
    };
  }, [active, update, dropdownRef, triggerRef]);

  return { position, placement, maxHeight: computedMaxHeight, update };
}
