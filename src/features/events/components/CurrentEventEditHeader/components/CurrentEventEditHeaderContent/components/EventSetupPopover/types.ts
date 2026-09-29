import { RefObject } from "react";
import type { EventPublishReadinessCheck } from "@/features/events/helpers/computeEventPublishReadiness.helper";

export interface EventSetupPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  eventId: string;
  eventName?: string;
  imageUrl?: string;
  percent: number;
  checks: EventPublishReadinessCheck[];
  canPublish: boolean;
  isPublished: boolean;
  isLoading: boolean;
}
