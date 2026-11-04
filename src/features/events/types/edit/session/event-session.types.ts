// Espelha o RDN de Sessões do Evento (progress/RDN-3H-event-sessions.md) —
// EventSession é a materialização persistida de um encontro concreto gerado
// a partir de um EventPeriodSlot; ProjectSessionAssignment designa um
// FormAssignment (não um Project inteiro) a uma dessas sessões.

export interface EventSession {
  id: string;
  eventId: string;
  slotId: string;
  date: string; // "YYYY-MM-DD"
  startsAt: string; // ISO
  endsAt: string; // ISO
  timezone?: string;

  // Override de exibição — sobrescreve slot.meta.title/description/location/
  // isVirtual só para esta sessão específica. null/ausente = herda do slot
  // (ver helpers/session/resolveSessionDisplayFields.helper.ts e
  // progress/RDN-3I-sessions-live-collab-dnd.md §8).
  title?: string | null;
  description?: string | null;
  location?: string | null;
  // null/ausente = herda de slot.meta.isVirtual; true/false = override
  // explícito desta sessão.
  isVirtual?: boolean | null;

  // Não confiável para leitura de "quais projetos estão aqui" — a
  // granularidade real é por FormAssignment (ver ProjectSessionAssignment).
  // A UI deriva a lista de projetos a partir dos FormAssignments designados
  // (populate + dedupe), nunca deste array.
  assignedProjectIds: string[];

  // true quando a data que originou esta sessão deixou de existir na
  // expansão atual do slot (edição de EventPeriod). Nunca apagada
  // automaticamente se tiver título customizado ou designação.
  orphaned: boolean;

  createdAt: string;
  updatedAt?: string;
}

export interface ProjectSessionAssignment {
  id: string;
  eventId: string;
  formAssignmentId: string; // designação é por vínculo, não pelo projeto inteiro
  eventSessionId: string;
  createdAt: string;
}

export interface UpdateEventSessionPayload {
  title?: string | null;
  description?: string | null;
  location?: string | null;
  isVirtual?: boolean | null;
}

export interface AssignSessionPayload {
  formAssignmentIds: string[];
}

// Contagens agregadas devolvidas em `meta.counts` pela listagem de sessões
// (sobre o evento inteiro, não só a página atual).
export interface EventSessionCounts {
  total: number;
  upcoming: number;
  ongoing: number;
  ended: number;
  orphaned: number;
}

export interface EventSessionListMeta {
  counts: EventSessionCounts;
}

// Os 4 campos que são "dado do usuário" da sessão. timezone/startsAt/endsAt/
// slotId/date são derivados do período — nunca são copiados.
export type SessionCopyField = "title" | "description" | "location" | "isVirtual";

// POST events/:eventId/sessions/:id/paste (:id = destino). `assignmentIds:
// "all"` = todas as designações que a origem tiver na hora de colar (usado
// pelo "sincronizar"). Designação é MOVIDA (formAssignmentId é único).
export interface PasteSessionPayload {
  sourceSessionId: string;
  fields: SessionCopyField[];
  assignmentIds: string[] | "all";
  deleteSource?: boolean;
  discardAssignments?: boolean;
}

export interface PasteSessionResult {
  session: EventSession;
  movedAssignmentIds: string[];
  sourceDeleted: boolean;
  // Designações que ainda estavam na origem quando deleteSource foi pedido
  // sem discardAssignments (a origem NÃO foi removida nesse caso).
  remainingAssignments: number;
}

export interface PasteSessionResponse {
  success: boolean;
  message?: string;
  data: PasteSessionResult;
}

// "Área de transferência" do copiar/colar — vive em memória no
// SessionTransferProvider. `values`/`label`/`dateLabel` são só um snapshot
// para exibição (chip e confirmação): o conteúdo real é lido pelo backend na
// hora de colar.
export interface SessionClipboard {
  sourceSessionId: string;
  fields: SessionCopyField[];
  assignmentIds: string[];
  values: Partial<Record<SessionCopyField, string | boolean>>;
  label: string;
  dateLabel: string;
}
