import { ReactNode } from "react";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface FormAssignmentSessionCardProps {
  item: SessionFormAssignmentItem;
  // Slot pra affordance de drag (modo board) ou controle "Mover para sessão"
  // (modo lista) — o card em si não tem ciência de dnd-kit nem de sessões,
  // só renderiza o vínculo (ver progress/RDN-3H-event-sessions.md §4/§6).
  trailingSlot?: ReactNode;
  // Faixa horizontal no topo do card — usada pelo handle de drag em telas
  // estreitas, onde uma alça vertical espremida do lado direito atrapalha o
  // texto e vira um alvo de toque pequeno demais (ver DraggableAssignmentCard).
  topHandleSlot?: ReactNode;
  compact?: boolean;
  className?: string;
  // Só usado pela sidebar de designação — indica visualmente que este item
  // já está designado a alguma sessão (item.currentSessionId != null), pra
  // não parecer disponível quando já não está (ver
  // progress/RDN-3I-sessions-live-collab-dnd.md §6).
  showAssignedBadge?: boolean;
  // true nas instâncias renderizadas dentro de DraggableAssignmentCard (board
  // de edição) e no DragOverlay — nesses casos o card já tem suas próprias
  // ações via trailingSlot (handle/remover/mover), então o ActionDropdown de
  // navegação (Ver Formulário/Abrir no construtor) não é renderizado.
  isEditMode?: boolean;
  // true quando algum avaliador designado deste vínculo tem scheduledAt
  // fora da janela (startsAt/endsAt) da sessão em que o card está sendo
  // exibido — calculado pelo caller (SessionsList, que já conhece a sessão
  // de cada coluna; ver evaluatorScheduleConsistency.helper.ts). O card
  // continua sem ciência de sessão, só recebe o resultado já pronto.
  hasScheduleConflict?: boolean;
}
