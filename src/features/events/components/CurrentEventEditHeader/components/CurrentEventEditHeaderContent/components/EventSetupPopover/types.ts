import { RefObject } from "react";
import type {
  EventPublishReadinessCheck,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";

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
}
