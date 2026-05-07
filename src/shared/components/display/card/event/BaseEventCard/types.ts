import { EventStatus } from "@/shared/types/features/event/event.structure.types";

export interface BaseEventCardData {
  id: string;
  name: string;
  slug: string;
  status?: EventStatus;
  imageUrl?: string | null;
  shortDescription?: string | null;
  /** Data ISO 8601 usada para exibição relativa (ex: "3 dias atrás") */
  dateIso?: string | null;
  locationName?: string | null;
}

/** Variante visual do card */
export type BaseEventCardVariant = "default" | "compact";

export interface BaseEventCardProps {
  event: BaseEventCardData;
  variant?: BaseEventCardVariant;
  /** Índice — usado para stagger de entrada com framer-motion */
  index?: number;
  onClick?: (id: string, slug: string) => void;
  className?: string;
  to: string;
}