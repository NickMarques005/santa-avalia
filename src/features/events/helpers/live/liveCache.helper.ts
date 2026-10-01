import type { AcademicEvent } from "@/features/events/types/event.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type {
  EvaluationProgressSocketSummary,
  EventProgressSocketPayload,
} from "@/features/events/types/event.live.progress.types";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { LiveActiveEvaluation } from "@/features/events/types/event.live.overview.types";
import type { LiveEvaluationGroupsData } from "@/features/events/services/live/useGetLiveEvaluationGroups.api";
import type { LiveEventQueryData } from "@/features/events/services/live/useGetLiveEvent.api";

// Mesclas PURAS do cache do modo live, alimentadas pelo socket (CurrentEventLiveSocketProvider). Todas
// recebem e devolvem o ENVELOPE da API (`{ data }`) — o formato que `useRequestQuery` guarda — e devolvem a
// MESMA referência quando nada muda (o React Query então não notifica ninguém).

// Prioridade de "mais precisa de atenção" → "menos" (espelha pickAggregateStatus do backend).
const STATUS_PRIORITY: EvaluationStatus[] = [
  "in_progress",
  "paused",
  "available",
  "scheduled",
  "not_evaluated",
  "no_show",
  "completed",
];

function pickAggregateStatus(statuses: EvaluationStatus[]): EvaluationStatus {
  if (statuses.length === 0) return "scheduled";
  return statuses.reduce((best, status) =>
    STATUS_PRIORITY.indexOf(status) < STATUS_PRIORITY.indexOf(best) ? status : best,
  );
}

// ─── Casca do live ───────────────────────────────────────────────────────────────────────────────────────

/**
 * Campos de ciclo de vida do evento (status, período, prorrogação, horários reais) vindos de um
 * `event:update` `kind:"lifecycle"`. `actualStartAt/actualEndAt` do evento são `startedAt/completedAt` do live.
 * `lifecycle` (ações possíveis, pendências) NÃO se deriva do patch — quem chama invalida a casca em seguida.
 */
export function mergeLiveLifecycle(
  old: LiveEventQueryData | undefined,
  patch: Partial<AcademicEvent>,
): LiveEventQueryData | undefined {
  if (!old?.data) return old;

  const next = { ...old.data };
  if ("status" in patch && patch.status) next.status = patch.status;
  if ("period" in patch) next.period = patch.period ?? null;
  if ("effectiveStartAt" in patch) next.effectiveStartAt = patch.effectiveStartAt ?? null;
  if ("effectiveEndAt" in patch) next.effectiveEndAt = patch.effectiveEndAt ?? null;
  if ("extendedEndAt" in patch) next.extendedEndAt = patch.extendedEndAt ?? null;
  if ("actualStartAt" in patch) next.startedAt = patch.actualStartAt ?? null;
  if ("actualEndAt" in patch) next.completedAt = patch.actualEndAt ?? null;
  if (patch.updatedAt) next.updatedAt = patch.updatedAt;

  return { ...old, data: next };
}

/** `presence:update` é snapshot completo (já deduplicado por usuário) — substitui o que o cache tem. */
export function mergeLivePresence(
  old: LiveEventQueryData | undefined,
  payload: EventPresenceUpdatePayload,
): LiveEventQueryData | undefined {
  if (!old?.data) return old;
  return {
    ...old,
    data: { ...old.data, activeNowCount: payload.onlineCount, onlineMembers: payload.onlineMembers },
  };
}

/**
 * `event:progress` é snapshot agregado — troca o painel e, para quem gerencia (`lifecycle` presente), as
 * pendências. `perEvaluator` não viaja no socket (room aberta a qualquer membro), então fica como estava.
 */
export function mergeLiveProgress(
  old: LiveEventQueryData | undefined,
  payload: EventProgressSocketPayload,
): LiveEventQueryData | undefined {
  if (!old?.data) return old;

  const { lifecycle } = old.data;
  return {
    ...old,
    data: {
      ...old.data,
      dashboard: payload.dashboard,
      lifecycle: lifecycle
        ? { ...lifecycle, pendingEvaluations: { ...lifecycle.pendingEvaluations, ...payload.pendingEvaluations } }
        : lifecycle,
    },
  };
}

/**
 * O snapshot de `event:progress` mudou algum contador de andamento? (evaluatedProjectCount/evaluatorCount não
 * mexem nos alertas.) Quem reage a "algo mudou de verdade" — como a recarga dos alertas — usa isto para não
 * refazer trabalho a cada snapshot idêntico.
 */
export function hasLiveProgressChanged(
  previous: EventLiveDashboardStats | undefined,
  next: EventLiveDashboardStats,
): boolean {
  if (!previous) return false;
  return (
    previous.totalScheduledEvaluations !== next.totalScheduledEvaluations ||
    previous.completedCount !== next.completedCount ||
    previous.pendingCount !== next.pendingCount ||
    previous.inProgressCount !== next.inProgressCount ||
    previous.notEvaluatedCount !== next.notEvaluatedCount ||
    previous.noShowCount !== next.noShowCount
  );
}

// ─── Listagens de avaliação (grupos por sessão / sessões do projeto) ────────────────────────────────────

/** Normaliza o `data` de um `event:update` de avaliação (um resumo, uma lista ou nada). */
export function toEvaluationSummaries(data: unknown): EvaluationProgressSocketSummary[] {
  const list = Array.isArray(data) ? data : data ? [data] : [];
  return list.filter(
    (item): item is EvaluationProgressSocketSummary =>
      typeof item === "object" && item !== null && "evaluationId" in item && "status" in item,
  );
}

export interface EvaluationGroupsPatchResult {
  data: LiveEvaluationGroupsData;
  // alguma linha passou a `in_progress` (ficou ativa agora) — o painel "em andamento" precisa recarregar
  becameInProgress: boolean;
}

function patchGroup(
  group: OccurrenceEvaluationGroup,
  byId: Map<string, EvaluationProgressSocketSummary>,
  result: { becameInProgress: boolean },
): OccurrenceEvaluationGroup {
  let groupChanged = false;

  const projects = group.projects.map((project) => {
    let projectChanged = false;

    const formAssignments = project.formAssignments.map((formAssignment) => {
      let assignmentChanged = false;

      const evaluators = formAssignment.evaluators.map((row) => {
        const current = row.evaluation;
        const summary = current ? byId.get(current.id) : undefined;
        if (!current || !summary) return row;

        // evento atrasado/duplicado (a mesma avaliação já está mais adiante) — nunca volta no tempo
        if (summary.updatedAt && current.updatedAt && summary.updatedAt < current.updatedAt) return row;

        if (current.status !== "in_progress" && summary.status === "in_progress") result.becameInProgress = true;

        const lockedAt = summary.locked ? (current.lockedAt ?? summary.updatedAt) : null;
        const unchanged =
          current.status === summary.status &&
          current.round === summary.round &&
          (current.lockedAt ?? null) === lockedAt &&
          (!summary.updatedAt || current.updatedAt === summary.updatedAt);
        if (unchanged) return row;

        assignmentChanged = true;
        return {
          ...row,
          evaluation: {
            ...current,
            status: summary.status,
            round: summary.round,
            lockedAt,
            updatedAt: summary.updatedAt ?? current.updatedAt,
          },
        };
      });

      if (!assignmentChanged) return formAssignment;
      projectChanged = true;
      return {
        ...formAssignment,
        evaluators,
        aggregateStatus: pickAggregateStatus(
          evaluators.flatMap((row) => (row.evaluation ? [row.evaluation.status] : [])),
        ),
      };
    });

    if (!projectChanged) return project;
    groupChanged = true;
    return { ...project, formAssignments };
  });

  return groupChanged ? { ...group, projects } : group;
}

/**
 * Aplica o andamento de avaliações (`event:update` evaluation) às linhas já carregadas — atualização
 * instantânea sem refetch (o autosave dispara isso a cada ~1,5 s por avaliador). Linhas que a listagem não
 * tem (avaliação criada agora, ou de outro avaliador que o usuário não enxerga) são ignoradas aqui; quem
 * chama decide quando recarregar.
 */
export function applyEvaluationSummariesToGroups(
  data: LiveEvaluationGroupsData,
  summaries: EvaluationProgressSocketSummary[],
): EvaluationGroupsPatchResult {
  const byId = new Map(summaries.map((summary) => [summary.evaluationId, summary]));
  const result = { becameInProgress: false };

  const groups = data.groups.map((group) => patchGroup(group, byId, result));
  const unassigned = data.unassigned ? patchGroup(data.unassigned, byId, result) : data.unassigned;

  const changed = unassigned !== data.unassigned || groups.some((group, index) => group !== data.groups[index]);
  return { data: changed ? { groups, unassigned } : data, becameInProgress: result.becameInProgress };
}

// ─── "Em andamento agora" ────────────────────────────────────────────────────────────────────────────────

/** Atualiza só a última atividade das avaliações que já estão na lista; entradas novas pedem refetch. */
export function touchActiveEvaluations(
  list: LiveActiveEvaluation[] | undefined,
  summaries: EvaluationProgressSocketSummary[],
): LiveActiveEvaluation[] | undefined {
  if (!list) return list;

  const byId = new Map(summaries.map((summary) => [summary.evaluationId, summary]));
  let changed = false;

  const next = list.map((item) => {
    const summary = byId.get(item.evaluationId);
    if (!summary?.updatedAt || summary.updatedAt <= item.lastActivityAt) return item;
    changed = true;
    return { ...item, lastActivityAt: summary.updatedAt };
  });

  return changed ? next : list;
}
