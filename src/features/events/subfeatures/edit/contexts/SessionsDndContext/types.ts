import React from "react";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionsDndContextValue {
  // Id composto (ver sessionsDnd.helpers.ts) do item sendo arrastado agora,
  // ou null fora de um drag — usado pelos cards de origem pra se
  // esmaecerem enquanto o DragOverlay mostra a cópia seguindo o ponteiro.
  activeDragId: string | number | null;
}

export interface SessionsDndProviderProps {
  children: React.ReactNode;
  // Para resolver o card/badge exibido no DragOverlay sem nova busca.
  assignments: SessionFormAssignmentItem[];
  projectGroups: SessionAssignableProjectGroup[];
  // Chamado no fim de um drag acionável (formAssignmentIds resolvidos +
  // sessão alvo) — a checagem de conflito/confirmação já aconteceu aqui
  // dentro, via useSessionAssignmentActions.
  onMove: (formAssignmentIds: string[], targetSessionId: string) => void;
  // Chamado ao soltar um vínculo já designado sobre a lixeira (DropTrashCan)
  // — mesma ação do botão "X" em DraggableAssignmentCard, só disparada por
  // drag em vez de clique.
  onUnassign: (sessionId: string, formAssignmentId: string) => void;
}
