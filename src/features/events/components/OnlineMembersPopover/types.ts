import type { RefObject } from "react";
import type { EventCompactMember } from "@/features/events/types/event.view.types";

export interface OnlineMembersPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  members: EventCompactMember[];
  // Default: members.length — permite bater com a contagem deduplicada do
  // backend mesmo se a lista de members vier truncada no futuro.
  onlineCount?: number;
  // true enquanto o primeiro snapshot de presença do evento ainda não
  // chegou via socket — mostra skeletons em vez de "0 online".
  isLoading?: boolean;
}
