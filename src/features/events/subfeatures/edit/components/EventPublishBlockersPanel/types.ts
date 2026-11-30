import type { EventPublishReadinessData } from "@/features/events/types/event.readiness.types";

export interface EventPublishBlockersPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  // Prontidão devolvida pelo backend (GET publish-readiness ou `data` do 422 EVENT_NOT_READY).
  readiness: EventPublishReadinessData | null;
  // Recalcula no backend depois que o organizador corrigiu algo (sem fechar o painel).
  onRecheck: () => void;
  isRechecking: boolean;
}
