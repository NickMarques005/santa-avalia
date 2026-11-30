import React from "react";
import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type {
  EventSession,
  SessionClipboard,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionTransferContextValue {
  // O que foi copiado (em memória) — null = nada copiado.
  clipboard: SessionClipboard | null;
  clearClipboard: () => void;
  // Mesmo gate do resto da página: só quem tem canManageSessions vê as ações.
  canManageSessions: boolean;
  // Copiar (de uma sessão desatualizada): abre o painel de escolha do que levar.
  openCopy: (session: EventSession) => void;
  // Sincronizar (de uma sessão desatualizada): abre o painel de escolha do destino.
  openSync: (session: EventSession) => void;
  // Colar o clipboard numa sessão atual: abre a confirmação.
  requestPaste: (target: EventSession) => void;
  // Remover uma sessão desatualizada (com confirmação).
  requestDelete: (session: EventSession) => void;
}

export interface SessionTransferProviderProps {
  children: React.ReactNode;
  eventId: string | null;
  period?: EventPeriod | null;
  // Designações por sessão (evento inteiro, sem as cópias otimistas de
  // drag-and-drop) — fonte da lista de formulários de cada origem e do "em branco".
  assignmentsBySession: Map<string, SessionFormAssignmentItem[]>;
}
