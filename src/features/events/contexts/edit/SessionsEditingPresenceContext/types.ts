import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";

export type SessionTargetType = "assignment-drag" | "session-field";

export type SessionField = "title" | "description" | "info";

// Alias sobre o tipo genérico — mantém os nomes já usados nesta feature
// (SessionEditingEntry) sem duplicar o shape.
export type SessionEditingEntry = CollaborationEntry<SessionTargetType, SessionField>;

export interface SessionsEditingPresenceContextValue {
  // Entradas de outros usuários agrupadas por objectId (sessão) — nunca
  // inclui o próprio usuário (filtrado em useCollaboration).
  entriesByTarget: Map<string, SessionEditingEntry[]>;
  // Outros usuários (exclui o autor) com pelo menos 1 entry ativa em Sessões
  // agora (qualquer sessão, qualquer campo/drag) — alimenta o
  // CollaboratorStack da toolbar, junto com isSelfActive.
  otherActiveActors: CollaborationActor[];
  // O próprio usuário atual tem pelo menos 1 entry ativa em Sessões agora.
  isSelfActive: boolean;
  announceStart: (
    targetType: SessionTargetType,
    targetId: string,
    field?: SessionField,
  ) => void;
  announceStop: (targetId: string) => void;
}

export interface SessionsEditingPresenceProviderProps {
  children: React.ReactNode;
  eventId: string | null;
}
