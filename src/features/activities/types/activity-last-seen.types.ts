export type ActivityLastSeenScope = "global" | "event";

export interface ActivityLastSeen {
  _id?: string;
  userId: string; // dono do ponteiro de leitura
  scope: ActivityLastSeenScope; // "global" (feed pessoal) ou "event" (feed de um evento)
  eventId?: string; // obrigatório quando scope === "event"
  lastSeenAt: string; // watermark ISO — tudo criado até aqui conta como lido
  lastSeenActivityId?: string; // última atividade vista, usado só para retomar scroll
  unmarkedActivityIds?: string[]; // exceções pontuais marcadas como não lida de novo, mesmo antes do watermark
  readActivityIds?: string[]; // exceções pontuais marcadas como lida individualmente, mesmo depois do watermark
  meta?: Record<string, unknown>;
}