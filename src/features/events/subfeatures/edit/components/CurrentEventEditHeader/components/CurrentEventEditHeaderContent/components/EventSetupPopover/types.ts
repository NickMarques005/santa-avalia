import { RefObject } from "react";
import type {
  EventPublishReadinessCheck,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";
import type { EventPhaseSummary } from "@/features/events/helpers/eventMainTask.helpers";

export interface EventSetupPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  eventId: string;
  eventName?: string;
  imageUrl?: string;
  percent: number;
  checks: EventPublishReadinessCheck[];
  // Recomendações não bloqueantes (sem descrição/capa/membros…) — só informativas.
  warnings?: EventReadinessIssue[];
  canPublish: boolean;
  isPublished: boolean;
  isLoading: boolean;
  // Depois de publicado o setup deixa de valer: o popover passa a mostrar o progresso do evento
  // (execução e conclusão incluídas) em fases, vindo do checklist de tarefas principais.
  progressPercent?: number | null;
  progressPhases?: EventPhaseSummary[];
}
