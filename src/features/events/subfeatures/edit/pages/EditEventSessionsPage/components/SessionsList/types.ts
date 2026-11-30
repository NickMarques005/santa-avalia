import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventStatus } from "@/shared/types/event/event.structure.types";
import type {
  EventSession,
  UpdateEventSessionPayload,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionsListProps {
  sessions: EventSession[];
  assignments: SessionFormAssignmentItem[];
  assignmentsBySession: Map<string, SessionFormAssignmentItem[]>;
  projectGroups: SessionAssignableProjectGroup[];
  period?: EventPeriod | null;
  // Instante compartilhado da página (ver useSessionsNow.ts) — repassado a
  // cada SessionColumn pro cálculo do badge de status.
  now: Date;
  // Status do evento — o badge de cada sessão só segue o horário com o evento em andamento.
  eventStatus?: EventStatus;
  onMove: (formAssignmentIds: string[], targetSessionId: string) => void;
  onUnassign: (sessionId: string, formAssignmentId: string) => void;
  onRemoveAll: (sessionId: string) => void;
  // Remove só os itens de UM projeto designados a UMA sessão específica —
  // outras sessões desse mesmo projeto não são afetadas (ver
  // ProjectAssignableGroupCard.onRemoveAllInSession).
  onRemoveProjectFromSession?: (sessionId: string, projectId: string) => void;
  onUpdateSession: (sessionId: string, patch: UpdateEventSessionPayload) => void;
  isRemovingAll: boolean;
  isRemovingProjectFromSession?: boolean;
  isUpdatingSession?: boolean;
  // Só relevante em modo edição — em modo visualização a sidebar de
  // designação não é renderizada (ver progress/RDN-3I-sessions-live-collab-dnd.md §3).
  isEditMode: boolean;
  // Evento já começou: o modo edição só altera dados básicos — sem arrastar nem designar.
  structureLocked?: boolean;
  sidebarOpen: boolean;
  onCloseSidebar: () => void;
}
