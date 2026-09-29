import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export interface LiveEventCompactCardProps {
  event: LiveEventCompactItem;
  // chamado ao clicar em "Participar"/"Visualizar" — útil pra fechar o
  // popover que envolve o card antes de navegar
  onNavigate?: () => void;
  className?: string;
}
