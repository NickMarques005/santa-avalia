import { useEffect } from "react";

export function useEscapeKey(isActive: boolean, onEscape?: () => void) {
  useEffect(() => {
    if (!isActive || !onEscape) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onEscape]);
}
