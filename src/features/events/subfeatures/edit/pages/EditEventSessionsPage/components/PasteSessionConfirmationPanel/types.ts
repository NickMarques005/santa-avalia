import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type {
  EventSession,
  SessionClipboard,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface PasteSessionConfirmation {
  // Remover a sessão desatualizada de origem depois de colar.
  deleteSource: boolean;
  // Só vira true quando deleteSource está ligado e sobrariam formulários na
  // origem que não foram copiados — o usuário já foi avisado de que ficam sem sessão.
  discardAssignments: boolean;
}

export interface PasteSessionConfirmationPanelProps {
  isOpen: boolean;
  // Sessão atual que vai receber a colagem.
  target: EventSession | null;
  clipboard: SessionClipboard | null;
  // Designações que a origem tem AGORA (não o snapshot do clipboard).
  sourceAssignments: SessionFormAssignmentItem[];
  period?: EventPeriod | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: (confirmation: PasteSessionConfirmation) => void | Promise<void>;
}
