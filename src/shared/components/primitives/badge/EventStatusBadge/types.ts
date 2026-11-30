import type { IconType } from "react-icons";
import { EventStatus } from "@/features/events/types/event.structure.types";
export interface EventStatusBadgeProps {
  status: EventStatus;
  isPublished?: boolean;
  // Quando true, sobrescreve status/label/ícone pro estado "arquivado" —
  // arquivado é ortogonal ao EventStatus (não é um valor do enum), mas é
  // mais relevante de comunicar do que o status normal enquanto ativo.
  isArchived?: boolean;
  className?: string;
  showPublishState?: boolean;
  fullWidth?: boolean;
}
export interface CompleteEventStatusConfig {
  label: string;
  icon: IconType;
  variant: string;
  color: string;
}