import type {
  EventSession,
  SessionClipboard,
  SessionCopyField,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// Regras puras do copiar/colar/sincronizar de sessões (ver
// docs/plans/PLANO_SESSOES_DESATUALIZADAS.md no backend). Só estes 4 campos
// são "dado do usuário" da sessão — timezone/startsAt/endsAt/slotId/date são
// derivados do período e nunca são copiados.

export const SESSION_COPY_FIELDS: readonly SessionCopyField[] = [
  "title",
  "description",
  "location",
  "isVirtual",
];

export const SESSION_COPY_FIELD_LABELS: Record<SessionCopyField, string> = {
  title: "Título",
  description: "Descrição",
  location: "Local",
  isVirtual: "Modalidade",
};

export type SessionFieldValue = string | boolean;
export type SessionFieldValues = Partial<Record<SessionCopyField, SessionFieldValue>>;

// Valor PRÓPRIO da sessão (override). null = herda do slot — não é algo que
// dê para copiar, e colar um campo nulo nunca limpa o do destino (mesma regra
// do backend). String só com espaços conta como vazia.
export function getOwnFieldValue(
  session: Pick<EventSession, SessionCopyField>,
  field: SessionCopyField,
): SessionFieldValue | null {
  const value = session[field];
  if (value == null) return null;
  if (typeof value === "string") return value.trim() === "" ? null : value;
  return value;
}

export function formatFieldValue(field: SessionCopyField, value: SessionFieldValue): string {
  if (field === "isVirtual") return value ? "Virtual" : "Presencial";
  return String(value);
}

// Campos que a sessão realmente tem (os únicos que dá para copiar).
export function getCopyableFields(session: Pick<EventSession, SessionCopyField>): SessionCopyField[] {
  return SESSION_COPY_FIELDS.filter((field) => getOwnFieldValue(session, field) !== null);
}

export function getOwnFieldValues(
  session: Pick<EventSession, SessionCopyField>,
  fields: readonly SessionCopyField[] = SESSION_COPY_FIELDS,
): SessionFieldValues {
  const values: SessionFieldValues = {};
  for (const field of fields) {
    const value = getOwnFieldValue(session, field);
    if (value !== null) values[field] = value;
  }
  return values;
}

// "Em branco" = sem override nenhum e sem item designado — o que uma sessão
// recém-criada pela regeneração do período parece. É o pool de destinos
// sugeridos do sincronizar.
export function isSessionBlank(
  session: Pick<EventSession, SessionCopyField>,
  assignmentCount: number,
): boolean {
  return assignmentCount === 0 && getCopyableFields(session).length === 0;
}

export interface PasteDiffRow {
  field: SessionCopyField;
  label: string;
  // null = o destino não tem valor próprio (herda do slot).
  current: string | null;
  next: string;
  // true = o destino já tem um valor diferente, que será substituído.
  overwrites: boolean;
}

// Linhas "atual → novo" do que será colado. Só entram campos que a origem tem
// — os demais não mudam nada no destino.
export function buildPasteDiff(
  values: SessionFieldValues,
  fields: readonly SessionCopyField[],
  target: Pick<EventSession, SessionCopyField>,
): PasteDiffRow[] {
  const rows: PasteDiffRow[] = [];
  for (const field of fields) {
    const next = values[field];
    if (next === undefined) continue;
    const current = getOwnFieldValue(target, field);
    rows.push({
      field,
      label: SESSION_COPY_FIELD_LABELS[field],
      current: current === null ? null : formatFieldValue(field, current),
      next: formatFieldValue(field, next),
      overwrites: current !== null && current !== next,
    });
  }
  return rows;
}

// Designações que continuariam na origem depois de mover só as copiadas — se
// a origem for removida, são essas que ficam sem sessão.
export function getLeftoverAssignments(
  sourceAssignments: readonly SessionFormAssignmentItem[],
  copiedAssignmentIds: Iterable<string>,
): SessionFormAssignmentItem[] {
  const copied = new Set(copiedAssignmentIds);
  return sourceAssignments.filter((item) => !copied.has(item.assignmentId));
}

// Designações do clipboard que ainda estão de fato na origem (outro usuário
// pode ter movido alguma desde que foi copiada).
export function getClipboardAssignmentsStillInSource(
  clipboard: Pick<SessionClipboard, "assignmentIds">,
  sourceAssignments: readonly SessionFormAssignmentItem[],
): SessionFormAssignmentItem[] {
  const wanted = new Set(clipboard.assignmentIds);
  return sourceAssignments.filter((item) => wanted.has(item.assignmentId));
}

const byStartsAt = (a: Pick<EventSession, "startsAt">, b: Pick<EventSession, "startsAt">) =>
  new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();

// Sugere (só como dica — o usuário sempre escolhe) o destino do sincronizar:
// a sessão EM BRANCO do mesmo slot na mesma posição ordinal que a origem tem
// entre as desatualizadas daquele slot. Ex.: período deslocado 10,11,12 →
// 17,18,19: a desatualizada do dia 10 sugere o 17, a do 11 sugere o 18. Se o
// período deslocou parcialmente (10,11,12 → 11,12,13), as sessões 11 e 12
// mantêm os dados e não entram no pool — a do dia 10 sugere o dia 13.
// `orphans` deve ser a lista COMPLETA de desatualizadas do evento e
// `candidates` as atuais (sem filtro de busca), senão a posição muda.
export function suggestSyncTarget(params: {
  source: Pick<EventSession, "id" | "slotId" | "startsAt">;
  orphans: readonly Pick<EventSession, "id" | "slotId" | "startsAt">[];
  candidates: readonly EventSession[];
  assignmentCountBySession: ReadonlyMap<string, number>;
}): string | null {
  const { source, orphans, candidates, assignmentCountBySession } = params;

  const sameSlotOrphans = orphans.filter((o) => o.slotId === source.slotId).sort(byStartsAt);
  const rank = sameSlotOrphans.findIndex((o) => o.id === source.id);
  if (rank < 0) return null;

  const blankSameSlot = candidates
    .filter(
      (c) =>
        !c.orphaned &&
        c.slotId === source.slotId &&
        isSessionBlank(c, assignmentCountBySession.get(c.id) ?? 0),
    )
    .sort(byStartsAt);

  return blankSameSlot[rank]?.id ?? null;
}
