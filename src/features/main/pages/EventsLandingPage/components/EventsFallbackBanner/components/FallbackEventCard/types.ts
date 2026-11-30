import type { FallbackEventShortcut } from "../../types";

export interface FallbackEventCardProps {
  item: FallbackEventShortcut;
  isActive: boolean;
  /** Só nos vizinhos: clicar traz o card para a frente. */
  onSelect?: () => void;
}
