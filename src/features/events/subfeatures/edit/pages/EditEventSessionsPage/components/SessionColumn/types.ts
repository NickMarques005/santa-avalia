import { ReactNode } from "react";
import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventStatus } from "@/shared/types/event/event.structure.types";
import type {
  EventSession,
  UpdateEventSessionPayload,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionColumnProps {
  session: EventSession;
  assignments: SessionFormAssignmentItem[];
  renderAssignment: (item: SessionFormAssignmentItem) => ReactNode;
  // Instante compartilhado da página (ver useSessionsNow.ts) — usado pra
  // calcular o badge de status (Futura/Em andamento/Encerrada).
  now: Date;
  // Status do evento — sem ele em andamento, o badge não segue o horário da sessão.
  eventStatus?: EventStatus;
  onRemoveAll?: () => void;
  isRemovingAll?: boolean;
  // Remove só os itens de um projeto específico designados a ESTA sessão —
  // ver ProjectAssignableGroupCard.onRemoveAllInSession.
  onRemoveProject?: (projectId: string) => void;
  isRemovingProject?: boolean;
  // Presente só em modo edição — injeta useDroppable (ref + estado "isOver")
  // em volta do corpo da coluna; SessionColumn em si não conhece dnd-kit
  // (ver progress/RDN-3I-sessions-live-collab-dnd.md §2/§3). Também usado
  // como sinal de "estamos em modo edição" pro empty state (EmptyDraggable
  // vs EmptyStateFallback) e pra habilitar edição de título/descrição/informações.
  bodyWrapper?: (children: ReactNode) => ReactNode;
  // Período do evento — usado só pra resolver herança de título/descrição/
  // local/isVirtual do slot (ver resolveSessionDisplayFields.helper.ts).
  // Ausente/null em modo visualização não quebra nada, só perde a herança
  // (cai no fallback textual).
  period?: EventPeriod | null;
  onUpdateSession?: (sessionId: string, patch: UpdateEventSessionPayload) => void;
  isUpdatingSession?: boolean;
  // Modo edição de dados básicos (título/descrição/local). Ausente = segue `bodyWrapper` (edição completa).
  isEditMode?: boolean;
  className?: string;
}
