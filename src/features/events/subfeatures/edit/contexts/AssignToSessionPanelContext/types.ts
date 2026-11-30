import React from "react";
import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface AssignToSessionPanelContextValue {
  // Abre o FloatingPanel de seleção de sessão para este vínculo — alternativa
  // sem drag-and-drop ao mesmo fluxo de designação (ver botão "Adicionar a
  // outra sessão" em DraggableAssignmentCard).
  openPicker: (item: SessionFormAssignmentItem) => void;
}

export interface AssignToSessionPanelProviderProps {
  children: React.ReactNode;
  // Sessões candidatas no picker — mesmo escopo (página atual) que o board
  // de DnD já usa, não busca as sessões de outras páginas.
  sessions: EventSession[];
  period?: EventPeriod | null;
  // Mesmo ponto único de designação usado pelo onDragEnd do board
  // (useSessionAssignmentActions.moveFormAssignmentsToSession) — já cobre a
  // checagem de conflito/confirmação, então não há novo serviço aqui.
  onAssign: (formAssignmentIds: string[], targetSessionId: string) => void;
}
