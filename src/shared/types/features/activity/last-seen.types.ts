export type ActivityLastSeenScope = "global" | "event";

export interface ActivityLastSeen {
  _id?: string;
  userId: string;                       // id do usuário
  scope: ActivityLastSeenScope;         // escopo da visualização da atividade
  eventId?: string;                     // se scope === "event", preencher
  lastSeenAt: string;                   // ISO timestamp (até onde o usuário leu)
  lastSeenActivityId?: string;          // última atividade vista
  meta?: Record<string, any>;           // dados extras
}