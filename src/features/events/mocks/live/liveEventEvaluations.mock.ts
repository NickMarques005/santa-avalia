import type { Evaluation, EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";
import type { EventActivity, EventActivityScope } from "@/features/activities/types/activity.types";
import type {
  OccurrenceEvaluationGroup,
  OccurrenceFormAssignmentGroup,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { LiveActiveEvaluation } from "@/features/events/types/event.live.overview.types";
import {
  MOCK_LIVE_EVENT_ID,
  buildLiveEventPeriodBounds,
  buildLiveFormAssignmentEvaluationMap,
  buildLiveFormAssignments,
  buildLiveSessionAssignments,
  buildLiveOccurrences,
  getFormAssignmentFormName,
  getLiveProjectName,
  getLiveProjectImageUrl,
  getLiveProjectDisciplines,
} from "./liveEventFixtures";
import { computeLiveDashboardStats } from "@/features/events/helpers/live/computeLiveDashboardStats";
import { computeOccurrenceTemporalState } from "@/features/events/helpers/live/occurrenceTemporalState";
import { buildUnassignedEvaluationGroup } from "@/features/events/helpers/live/buildUnassignedEvaluationGroup";

// Prioridade de "mais precisa de atenção" -> "menos precisa" — usada pra
// resolver o aggregateStatus de um FormAssignment com múltiplos avaliadores.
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
  let best = statuses[0];
  let bestIdx = STATUS_PRIORITY.indexOf(best);
  for (const status of statuses) {
    const idx = STATUS_PRIORITY.indexOf(status);
    if (idx < bestIdx) {
      best = status;
      bestIdx = idx;
    }
  }
  return best;
}

// Agrupa um conjunto já filtrado de FormAssignments por projeto (dedupe, na
// ordem da 1ª aparição) — compartilhado entre uma sessão real (buildAllGroups)
// e o bucket sintético "sem sessão" (buildUnassignedProjectGroups), já que a
// regra de agregação por projeto/vínculo é a mesma nos dois casos.
function buildProjectGroups(
  formAssignments: FormAssignment[],
  evaluationsByFormAssignment: Map<string, Evaluation[]>
): OccurrenceProjectGroup[] {
  const projectIds = [...new Set(formAssignments.map((fa) => fa.projectId))];

  return projectIds.map((projectId) => {
    const projectFormAssignments = formAssignments.filter((fa) => fa.projectId === projectId);

    const formAssignmentGroups: OccurrenceFormAssignmentGroup[] = projectFormAssignments.map((fa) => {
      const evaluations = evaluationsByFormAssignment.get(fa.id) ?? [];
      const evaluators = fa.gradedEvaluators.map((evaluator, idx) => ({
        evaluator,
        evaluation: evaluations[idx] ?? null,
      }));
      const statuses = evaluators
        .map((row) => row.evaluation?.status)
        .filter((s): s is EvaluationStatus => Boolean(s));

      return {
        formAssignment: fa,
        formName: getFormAssignmentFormName(fa.id),
        evaluators,
        aggregateStatus: statuses.length ? pickAggregateStatus(statuses) : "scheduled",
      };
    });

    return {
      projectId,
      projectName: getLiveProjectName(projectId),
      projectImageUrl: getLiveProjectImageUrl(projectId),
      disciplines: getLiveProjectDisciplines(projectId),
      formAssignments: formAssignmentGroups,
    };
  });
}

function buildAllGroups(now: Date): OccurrenceEvaluationGroup[] {
  const occurrences = buildLiveOccurrences(now);
  const sessionAssignments = buildLiveSessionAssignments();
  const formAssignments = buildLiveFormAssignments();
  const evaluationsByFormAssignment = buildLiveFormAssignmentEvaluationMap();

  return occurrences.map((occurrence) => {
    // A sessão só conhece vínculos form×projeto: os projetos dela são
    // derivados dos vínculos designados, e cada projeto só carrega os
    // vínculos designados A ESTA sessão — os demais vínculos do mesmo
    // projeto pertencem a outras sessões (ou ao bucket sem sessão).
    const assignedIds = new Set(
      sessionAssignments.filter((a) => a.eventSessionId === occurrence.id).map((a) => a.formAssignmentId)
    );
    const sessionFormAssignments = formAssignments.filter((fa) => assignedIds.has(fa.id));

    return {
      occurrence,
      temporalState: computeOccurrenceTemporalState(occurrence, now),
      projects: buildProjectGroups(sessionFormAssignments, evaluationsByFormAssignment),
      isUnassigned: false,
    };
  });
}

// FormAssignments sem nenhum ProjectSessionAssignment — sessionMode "free"
// permite isso (ver buildUnassignedEvaluationGroup.helper.ts). Não depende de
// `now`: a pertinência ao bucket é estrutural (tem ou não sessão), não
// temporal.
function buildUnassignedProjectGroups(): OccurrenceProjectGroup[] {
  const sessionAssignments = buildLiveSessionAssignments();
  const formAssignments = buildLiveFormAssignments();
  const evaluationsByFormAssignment = buildLiveFormAssignmentEvaluationMap();

  const assignedFormAssignmentIds = new Set(sessionAssignments.map((a) => a.formAssignmentId));
  const unassignedFormAssignments = formAssignments.filter((fa) => !assignedFormAssignmentIds.has(fa.id));

  return buildProjectGroups(unassignedFormAssignments, evaluationsByFormAssignment);
}

function filterProjectGroupsByEvaluator(
  projects: OccurrenceProjectGroup[],
  evaluatorId: string
): OccurrenceProjectGroup[] {
  return projects
    .map((project) => {
      const formAssignments = project.formAssignments
        .map((fa) => ({
          ...fa,
          evaluators: fa.evaluators.filter((row) => row.evaluator.userId === evaluatorId),
        }))
        .filter((fa) => fa.evaluators.length > 0);
      return { ...project, formAssignments };
    })
    .filter((project) => project.formAssignments.length > 0);
}

function filterGroupsByEvaluator(groups: OccurrenceEvaluationGroup[], evaluatorId: string): OccurrenceEvaluationGroup[] {
  return groups
    .map((group) => ({ ...group, projects: filterProjectGroupsByEvaluator(group.projects, evaluatorId) }))
    .filter((group) => group.projects.length > 0);
}

// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventEvaluationGroups(
  eventId: string,
  opts?: { evaluatorId?: string }
): Promise<OccurrenceEvaluationGroup[]> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 700));

  const groups = buildAllGroups(new Date());

  if (opts?.evaluatorId) {
    return filterGroupsByEvaluator(groups, opts.evaluatorId);
  }

  return groups;
}

// Bucket sintético (sessionMode "free") com os vínculos form×projeto sem
// nenhuma sessão designada, event-wide — ver buildUnassignedEvaluationGroup.
// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventUnassignedEvaluations(
  eventId: string,
  opts?: { evaluatorId?: string }
): Promise<OccurrenceEvaluationGroup | null> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 500));

  const now = new Date();
  let projects = buildUnassignedProjectGroups();
  if (opts?.evaluatorId) {
    projects = filterProjectGroupsByEvaluator(projects, opts.evaluatorId);
  }

  return buildUnassignedEvaluationGroup(projects, buildLiveEventPeriodBounds(now), now);
}

function filterGroupsByProject(groups: OccurrenceEvaluationGroup[], projectId: string): OccurrenceEvaluationGroup[] {
  return groups
    .map((group) => ({
      ...group,
      projects: group.projects.filter((p) => p.projectId === projectId),
    }))
    .filter((group) => group.projects.length > 0);
}

// Todas as sessões (Occurrence) em que o projeto tem ao menos 1 vínculo
// designado, cada uma já com só os formAssignments DESTE projeto — usado pela
// página de detalhe do projeto (aba Projetos do live) pra montar as seções
// "Sessões" e "Avaliações" a partir da mesma fonte.
// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventProjectSessions(
  eventId: string,
  projectId: string
): Promise<OccurrenceEvaluationGroup[]> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 600));

  const groups = filterGroupsByProject(buildAllGroups(new Date()), projectId);
  return groups.sort((a, b) => Date.parse(a.occurrence.startsAt) - Date.parse(b.occurrence.startsAt));
}

// Bucket sintético (sessionMode "free") escopado a 1 projeto — usado pela
// página de detalhe do projeto junto com fetchLiveEventProjectSessions, pra
// mostrar também os vínculos desse projeto sem sessão designada.
// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventProjectUnassignedEvaluations(
  eventId: string,
  projectId: string
): Promise<OccurrenceEvaluationGroup | null> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 450));

  const now = new Date();
  const projects = buildUnassignedProjectGroups().filter((p) => p.projectId === projectId);

  return buildUnassignedEvaluationGroup(projects, buildLiveEventPeriodBounds(now), now);
}

// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventDashboardStats(eventId: string): Promise<EventLiveDashboardStats> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 400));

  const groups = buildAllGroups(new Date());
  const evaluations = [...groups.flatMap((g) => g.projects), ...buildUnassignedProjectGroups()]
    .flatMap((p) => p.formAssignments)
    .flatMap((fa) => fa.evaluators)
    .map((row) => row.evaluation)
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return computeLiveDashboardStats(evaluations);
}

// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventActivities(
  eventId: string,
  opts?: { scope?: EventActivityScope; limit?: number }
): Promise<EventActivity[]> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 400));

  const { limit = 5 } = opts ?? {};
  const now = new Date();
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60 * 1000).toISOString();
  const groups = buildAllGroups(now);

  const completedRows = [...groups.flatMap((g) => g.projects), ...buildUnassignedProjectGroups()]
    .flatMap((p) => p.formAssignments.map((fa) => ({ fa, projectName: p.projectName })))
    .flatMap(({ fa, projectName }) =>
      fa.evaluators
        .filter((row) => row.evaluation?.status === "completed")
        .map((row) => ({ row, fa, projectName }))
    );

  const evaluationActivities: EventActivity[] = completedRows.map(({ row, fa, projectName }, idx) => ({
    id: `live-activity-${fa.formAssignment.id}-${idx}`,
    activityType: "event",
    kind: "evaluation-published",
    scope: "evaluation",
    eventId: MOCK_LIVE_EVENT_ID,
    message: `${projectName} teve sua avaliação finalizada por ${row.evaluator.name}`,
    actor: { id: row.evaluator.userId, name: row.evaluator.name, avatarUrl: row.evaluator.avatarUrl },
    severity: "info",
    createdAt: row.evaluation?.updatedAt ?? minutesAgo(idx * 5),
    entity: { type: "evaluation", label: projectName },
    resources: {
      projectId: fa.formAssignment.projectId,
      formId: fa.formAssignment.formId,
      evaluationId: row.evaluation?.id,
    },
  }));

  // Atividades de outros escopos — cobrem o mapeamento de ícone/severidade da
  // lista sem depender de mais fixtures de avaliação.
  const otherActivities: EventActivity[] = [
    {
      id: "live-activity-manage-user-1",
      activityType: "event",
      kind: "manage-user-added",
      scope: "manage-user",
      eventId: MOCK_LIVE_EVENT_ID,
      message: "Juliana Costa foi adicionada como avaliadora do evento",
      actor: { id: "org-1", name: "Prof. Carlos Mendes", avatarUrl: "https://i.pravatar.cc/150?img=20" },
      severity: "info",
      createdAt: minutesAgo(9),
      entity: { type: "manage-user", label: "Juliana Costa" },
    },
    {
      id: "live-activity-evaluation-note-1",
      activityType: "event",
      kind: "evaluation-updated",
      scope: "evaluation",
      eventId: MOCK_LIVE_EVENT_ID,
      message: `${getLiveProjectName("live-proj-6")} recebeu observação do avaliador`,
      actor: { id: "u3", name: "Ana Costa", avatarUrl: "https://i.pravatar.cc/150?img=3" },
      severity: "warning",
      createdAt: minutesAgo(22),
      entity: { type: "evaluation", label: getLiveProjectName("live-proj-6") },
      resources: { projectId: "live-proj-6" },
    },
    {
      id: "live-activity-resource-1",
      activityType: "event",
      kind: "resource-uploaded",
      scope: "resource",
      eventId: MOCK_LIVE_EVENT_ID,
      message: `Novos arquivos anexados em ${getLiveProjectName("live-proj-3")}`,
      actor: { id: "org-1", name: "Prof. Carlos Mendes", avatarUrl: "https://i.pravatar.cc/150?img=20" },
      severity: "info",
      createdAt: minutesAgo(36),
      entity: { type: "resource", label: getLiveProjectName("live-proj-3") },
      resources: { projectId: "live-proj-3" },
    },
  ];

  const activities = [...evaluationActivities, ...otherActivities].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );
  const filtered = opts?.scope ? activities.filter((a) => a.scope === opts.scope) : activities;

  return filtered.slice(0, limit);
}

// Avaliações com status "in_progress" (event-wide, não só da sessão atual) —
// já resolvidas com nomes de avaliador/projeto/form, como o backend devolveria.
// eventId não é usado hoje (mock cobre um único evento).
export async function fetchLiveEventActiveEvaluations(
  eventId: string,
  opts?: { limit?: number }
): Promise<LiveActiveEvaluation[]> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 450));

  const { limit } = opts ?? {};
  const groups = buildAllGroups(new Date());

  const active = [...groups.flatMap((g) => g.projects), ...buildUnassignedProjectGroups()]
    .flatMap((p) =>
      p.formAssignments.flatMap((fa) =>
        fa.evaluators
          .filter((row) => row.evaluation?.status === "in_progress")
          .map((row) => ({
            evaluationId: row.evaluation!.id,
            evaluator: {
              id: row.evaluator.userId,
              name: row.evaluator.name,
              avatarUrl: row.evaluator.avatarUrl,
            },
            projectId: p.projectId,
            projectName: p.projectName,
            formAssignmentId: fa.formAssignment.id,
            formName: fa.formName,
            lastActivityAt: row.evaluation!.updatedAt ?? new Date().toISOString(),
          }))
      )
    )
    .sort((a, b) => Date.parse(b.lastActivityAt) - Date.parse(a.lastActivityAt));

  return limit ? active.slice(0, limit) : active;
}
