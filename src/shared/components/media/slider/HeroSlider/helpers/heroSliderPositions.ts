import { SlidePosition } from "../types";

export function getSlidePosition(
  cardIndex: number,
  activeIndex: number,
  total: number,
): SlidePosition {
  if (cardIndex === activeIndex) return "active";
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  if (cardIndex === prevIndex) return "prev";
  if (cardIndex === nextIndex) return "next";
  return "hidden";
}

export function getCardTransform(
  position: SlidePosition,
  hasMascot: boolean,
): {
  x: string;
  scale: number;
  opacity: number;
  zIndex: number;
  pointerEvents: "auto" | "none";
} {
  const activeOffset = hasMascot ? "12%" : "0%";

  switch (position) {
    case "active":
      return {
        x: activeOffset,
        scale: 1,
        opacity: 1,
        zIndex: 10,
        pointerEvents: "auto",
      };
    case "prev":
      return {
        x: hasMascot ? "-54%" : "-60%",
        scale: 0.83,
        opacity: 0.42,
        zIndex: 5,
        pointerEvents: "auto",
      };
    case "next":
      return {
        x: hasMascot ? "78%" : "72%",
        scale: 0.83,
        opacity: 0.42,
        zIndex: 5,
        pointerEvents: "auto",
      };
    case "hidden":
      return {
        x: "0%",
        scale: 0.7,
        opacity: 0,
        zIndex: 0,
        pointerEvents: "none",
      };
  }
}
