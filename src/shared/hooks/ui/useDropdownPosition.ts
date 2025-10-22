// /shared/hooks/ui/useDropdownPosition.ts
import { useCallback, useLayoutEffect, useRef, useState, RefObject } from "react";

type Placement = "bottom" | "top" | "auto";
type Position = { top: number; left: number; width: number };

interface Options {
  preferredPlacement?: Placement;
  margin?: number;
  maxWidth?: number;
  matchTriggerWidth?: boolean;
  maxHeight?: number;
}

function round(n: number) { return Math.round(n); }

export function useDropdownPosition(
  triggerRef: RefObject<HTMLElement | null>,
  dropdownRef: RefObject<HTMLElement | null>,
  active: boolean = false,
  marginOrOptions: number | Options = 8,
  maybeOptions: Options = {}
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

  const { preferredPlacement, margin = 8, maxWidth = 420, matchTriggerWidth = false, maxHeight: callerMaxHeight } = options;

  const [position, setPosition] = useState<Position>({ top: 0, left: 0, width: 160 });
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");
  const [computedMaxHeight, setComputedMaxHeight] = useState<number | undefined>(undefined);

  // keep last values to avoid repeated setState causing re-layout loops
  const lastRef = useRef({ top: 0, left: 0, width: 0, placement: "bottom" as "top" | "bottom", maxHeight: undefined as number | undefined });
  const rafRef = useRef<number | null>(null);

  const update = useCallback(() => {
    const trigger = triggerRef?.current;
    const dropdown = dropdownRef?.current;
    if (!trigger || !dropdown) return;

    // measure trigger
    const trigRect = trigger.getBoundingClientRect();

    // viewport
    const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

    // measure natural content height (use scrollHeight to avoid reading current constrained height)
    const contentHeight = Math.max(0, dropdown.scrollHeight || dropdown.offsetHeight || 0);

    // width calculation (use current dropdown offsetWidth as a hint)
    const naturalDdWidth = Math.max(80, dropdown.offsetWidth || trigRect.width);
    let desiredWidth = matchTriggerWidth ? trigRect.width : Math.min(Math.max(naturalDdWidth, trigRect.width * 0.5), maxWidth);
    desiredWidth = Math.min(desiredWidth, Math.max(80, vw - margin * 2));

    // horizontal clamp: prefer aligning left = trigger.left but clamp inside viewport margins
    let left = round(trigRect.left);
    if (left + desiredWidth + margin > vw) {
      left = Math.max(margin, round(vw - desiredWidth - margin));
    }
    if (left < margin) left = margin;

    // vertical: compute available space
    const spaceBelow = Math.max(0, vh - trigRect.bottom - margin);
    const spaceAbove = Math.max(0, trigRect.top - margin);

    // pick placement using contentHeight (not current rendered height)
    let chosenPlacement: "bottom" | "top" = "bottom";
    if (preferredPlacement === "top") chosenPlacement = "top";
    else if (preferredPlacement === "bottom") chosenPlacement = "bottom";
    else {
      // auto: choose where more space exists for contentHeight, prefer below when equal
      chosenPlacement = (spaceBelow >= contentHeight || spaceBelow >= spaceAbove) ? "bottom" : "top";
    }

    // compute allowed vertical space for the chosen placement
    let available = chosenPlacement === "bottom" ? spaceBelow : spaceAbove;
    // if chosenPlacement doesn't accommodate contentHeight but the opposite side has more, flip
    if (contentHeight > available) {
      if (chosenPlacement === "bottom" && spaceAbove > spaceBelow) {
        chosenPlacement = "top";
        available = spaceAbove;
      } else if (chosenPlacement === "top" && spaceBelow > spaceAbove) {
        chosenPlacement = "bottom";
        available = spaceBelow;
      }
    }

    // compute desiredHeight using available space and callerMaxHeight
    const usableViewportSpace = Math.max(0, Math.min(available, vh - margin * 2));
    let desiredHeight = Math.min(contentHeight, callerMaxHeight ?? Infinity, usableViewportSpace);
    // fallback minimal height if usableViewportSpace is 0 (very small viewport)
    if (desiredHeight <= 0) {
      desiredHeight = Math.min(callerMaxHeight ?? vh - margin * 2, Math.max(80, vh - margin * 2));
    }

    // final maxHeight only if content is larger than desiredHeight (so we need scroll)
    const finalMaxHeight = contentHeight > desiredHeight ? Math.round(desiredHeight) : undefined;

    // compute top coordinate depending on final placement and desiredHeight
    let top: number;
    if (chosenPlacement === "bottom") {
      top = round(trigRect.bottom + margin);
      // ensure dropdown doesn't overflow bottom
      const maxTop = vh - (finalMaxHeight ?? contentHeight) - margin;
      if (top > maxTop) top = Math.max(margin, round(maxTop));
    } else {
      // top placement: position so dropdown bottom aligns with trigger.top - margin
      top = round(trigRect.top - (finalMaxHeight ?? contentHeight) - margin);
      if (top < margin) top = margin;
    }

    // round final values
    const next = { top: round(top), left: round(left), width: round(desiredWidth) };

    // set state only if changed (shallow compare) to avoid loops
    const prev = lastRef.current;
    const changed =
      prev.top !== next.top ||
      prev.left !== next.left ||
      prev.width !== next.width ||
      prev.placement !== chosenPlacement ||
      prev.maxHeight !== finalMaxHeight;

    if (changed) {
      lastRef.current = { top: next.top, left: next.left, width: next.width, placement: chosenPlacement, maxHeight: finalMaxHeight };
      setPlacement(chosenPlacement);
      setPosition(next);
      setComputedMaxHeight(finalMaxHeight);
    }
  }, [triggerRef, dropdownRef, preferredPlacement, margin, maxWidth, matchTriggerWidth, callerMaxHeight]);

  useLayoutEffect(() => {
    if (!active) return;

    // schedule first measurement after paint
    rafRef.current = requestAnimationFrame(() => update());

    // observe dropdown content & trigger size changes
    let ro: ResizeObserver | null = null;
    let roTrigger: ResizeObserver | null = null;

    try {
      if (typeof ResizeObserver !== "undefined" && dropdownRef?.current) {
        ro = new ResizeObserver(() => {
          // use rAF to coalesce multiple RO calls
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
      if (roTrigger && triggerRef.current) roTrigger.unobserve(triggerRef.current);
    };
  }, [active, update, dropdownRef, triggerRef]);

  return { position, placement, maxHeight: computedMaxHeight, update };
}
