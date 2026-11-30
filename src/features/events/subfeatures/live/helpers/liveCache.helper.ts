import type { EvaluationTimer } from "@/shared/types/evaluation/evaluationTimer.types";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import type {
  EvaluationProgressSocketSummary,
  EventProgressSocketPayload,
} from "@/features/events/types/event.live.progress.types";
import type {
  LiveBoardGroup,
  LiveEvaluationCounts,
  LiveEvaluationsPage,
  OccurrenceEvaluationGroup,
} from "@/features/events/types/event.live.evaluation.types";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { LiveActiveEvaluation } from "@/features/events/types/event.live.overview.types";
import type { LiveEvaluationGroupsData } from "@/features/events/subfeatures/live/services/useGetLiveEvaluationGroups.api";
import type { LiveEventQueryData } from "@/features/events/subfeatures/live/services/useGetLiveEvent.api";

// Mesclas PURAS do cache do modo live, alimentadas pelo socket (CurrentEventLiveSocketProvider). Todas
// recebem e devolvem o ENVELOPE da API (`{ data }`) — o formato que `useRequestQuery` guarda — e devolvem a
// MESMA referência quando nada muda (o React Query então não notifica ninguém).

// Prioridade de "mais precisa de atenção" → "menos" (espelha pickAggregateStatus do backend).
const STATUS_PRIORITY: EvaluationStatus[] = [
  "in_progress",
  "available",
  "overdue",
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
  if (patch.lifecycle && "resultsPublishedAt" in patch.lifecycle) {
    next.resultsPublishedAt = patch.lifecycle.resultsPublishedAt ?? null;
  }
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
    previous.overdueCount !== next.overdueCount ||
    previous.inProgressCount !== next.inProgressCount ||
    previous.notEvaluatedCount !== next.notEvaluatedCount ||
    previous.noShowCount !== next.noShowCount
  );
}

// ─── Listagens de avaliação (grupos por sessão / sessões do projeto) ────────────────────────────────────

/** Normaliza o `data` de um `event:update` de avaliação (um resumo, uma lista ou nada). */
// Mesmo cronômetro: rodando/parado, tempo e última ação iguais (cada envio traz um objeto novo).
const sameTimer = (a: EvaluationTimer | null | undefined, b: EvaluationTimer | null) =>
  (a ?? null) === b || (!!a && !!b && a.running === b.running && a.elapsedMs === b.elapsedMs && a.updatedAt === b.updatedAt);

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
          (current.lockedAt ?? null) === lockedAt &&
          (summary.startedLate === undefined || current.startedLate === summary.startedLate) &&
          (summary.discarded === undefined || !!current.discarded === summary.discarded) &&
          (summary.timer === undefined || sameTimer(current.timer, summary.timer)) &&
          (!summary.updatedAt || current.updatedAt === summary.updatedAt);
        if (unchanged) return row;

        assignmentChanged = true;
        return {
          ...row,
          evaluation: {
            ...current,
            status: summary.status,
            lockedAt,
            startedLate: summary.startedLate ?? current.startedLate,
            discarded: summary.discarded ?? current.discarded,
            timer: summary.timer !== undefined ? summary.timer : current.timer,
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

type CountsDelta = Pick<LiveEvaluationCounts, "completed" | "overdue" | "inProgress">;

const statusDelta = (from?: EvaluationStatus, to?: EvaluationStatus): CountsDelta => ({
  completed: Number(to === "completed") - Number(from === "completed"),
  overdue: Number(to === "overdue") - Number(from === "overdue"),
  inProgress: Number(to === "in_progress") - Number(from === "in_progress"),
});

const addDelta = (target: Map<string, CountsDelta>, key: string, delta: CountsDelta) => {
  const current = target.get(key) ?? { completed: 0, overdue: 0, inProgress: 0 };
  target.set(key, {
    completed: current.completed + delta.completed,
    overdue: current.overdue + delta.overdue,
    inProgress: current.inProgress + delta.inProgress,
  });
};

const applyDelta = <T extends { summary?: LiveEvaluationCounts }>(node: T, delta?: CountsDelta): T =>
  delta && node.summary && (delta.completed || delta.overdue || delta.inProgress)
    ? {
        ...node,
        summary: {
          ...node.summary,
          completed: node.summary.completed + delta.completed,
          overdue: node.summary.overdue + delta.overdue,
          inProgress: node.summary.inProgress + delta.inProgress,
        },
      }
    : node;

/**
 * Mesmo patch, para as páginas da aba Avaliações (`GET .../live/evaluations`, paginada). Atualiza as linhas já
 * carregadas e ajusta (por diferença) os `summary` de vínculo, projeto e sessão — que são do conjunto INTEIRO, não só
 * das linhas carregadas —, em TODAS as páginas onde o nó aparece. Assim os selos ("2 atrasadas", "5/12") acompanham o
 * socket sem esperar o refetch (que ainda é pedido para o que o cache não sabe: nova linha, mudança de filtro).
 */
export function applyEvaluationSummariesToBoardPages(
  pages: LiveEvaluationsPage[],
  summaries: EvaluationProgressSocketSummary[],
): { pages: LiveEvaluationsPage[]; becameInProgress: boolean } {
  let becameInProgress = false;
  let changed = false;

  const patched = pages.map((page) => {
    const result = applyEvaluationSummariesToGroups({ groups: page.groups, unassigned: null }, summaries);
    becameInProgress = becameInProgress || result.becameInProgress;
    const groups = result.data.groups as LiveBoardGroup[];
    if (groups.every((group, index) => group === page.groups[index])) return page;
    changed = true;
    return { ...page, groups };
  });
  if (!changed) return { pages, becameInProgress };

  // Diferença de status por linha (antes × depois), somada por vínculo, projeto e sessão.
  const assignmentDeltas = new Map<string, CountsDelta>();
  const projectDeltas = new Map<string, CountsDelta>();
  const groupDeltas = new Map<string, CountsDelta>();
  pages.forEach((page, pageIndex) => {
    page.groups.forEach((group, groupIndex) => {
      const nextGroup = patched[pageIndex].groups[groupIndex];
      if (nextGroup === group) return;
      group.projects.forEach((project, projectIndex) => {
        project.formAssignments.forEach((assignment, assignmentIndex) => {
          const nextAssignment = nextGroup.projects[projectIndex].formAssignments[assignmentIndex];
          assignment.evaluators.forEach((row, rowIndex) => {
            const delta = statusDelta(row.evaluation?.status, nextAssignment.evaluators[rowIndex].evaluation?.status);
            addDelta(assignmentDeltas, assignment.formAssignment.id, delta);
            addDelta(projectDeltas, `${group.occurrence.id}:${project.projectId}`, delta);
            addDelta(groupDeltas, group.occurrence.id, delta);
          });
        });
      });
    });
  });

  // Vínculo com linhas em outras páginas: o status agregado recalculado só com as linhas carregadas seria
  // enganoso — mantém o do servidor (o refetch que sempre acompanha uma mudança de status o atualiza).
  const serverAggregate = new Map(
    pages.flatMap((page) =>
      page.groups.flatMap((group) =>
        group.projects.flatMap((project) =>
          project.formAssignments.map((assignment) => [assignment.formAssignment.id, assignment.aggregateStatus] as const),
        ),
      ),
    ),
  );

  const next = patched.map((page) => ({
    ...page,
    groups: page.groups.map((group) =>
      applyDelta(
        {
          ...group,
          projects: group.projects.map((project) =>
            applyDelta(
              {
                ...project,
                formAssignments: project.formAssignments.map((assignment) =>
                  applyDelta(
                    assignment.summary && assignment.summary.total > assignment.evaluators.length
                      ? {
                          ...assignment,
                          aggregateStatus: serverAggregate.get(assignment.formAssignment.id) ?? assignment.aggregateStatus,
                        }
                      : assignment,
                    assignmentDeltas.get(assignment.formAssignment.id),
                  ),
                ),
              },
              projectDeltas.get(`${group.occurrence.id}:${project.projectId}`),
            ),
          ),
        },
        groupDeltas.get(group.occurrence.id),
      ),
    ),
  }));

  return { pages: next, becameInProgress };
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
