import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type {
  LiveEventProjectFacets,
  LiveEventProjectItem,
  LiveEventProjectsPage,
  LiveEventProjectsQuery,
  LiveEventProjectSummary,
  LiveProjectSortType,
} from "@/features/events/types/event.live.project.types";
import { resolveLiveProjectState } from "@/features/events/helpers/live/resolveLiveProjectState";
import {
  MOCK_CURRENT_EVALUATOR_ID,
  buildLiveFormAssignmentEvaluationMap,
  buildLiveFormAssignments,
  buildLiveOccurrences,
  buildLiveProjects,
  buildLiveSessionAssignments,
} from "./liveEventFixtures";

const ONGOING_STATUSES: EvaluationStatus[] = ["in_progress", "paused"];

// Dados 100% mocados: o id do usuário logado de verdade nunca bate com os
// evaluatorIds dos fixtures, então o mock simula sempre o avaliador de
// referência (MOCK_CURRENT_EVALUATOR_ID). Com backend real, "mine" vem do
// token — a UI só manda scope.
function buildAllProjectItems(): LiveEventProjectItem[] {
  const formAssignments = buildLiveFormAssignments();
  const evaluationsByFormAssignment = buildLiveFormAssignmentEvaluationMap();
  const sessionAssignments = buildLiveSessionAssignments();

  return buildLiveProjects().map((project) => {
    const projectAssignments = formAssignments.filter((fa) => fa.projectId === project.id);
    const projectAssignmentIds = new Set(projectAssignments.map((fa) => fa.id));

    const evaluations = projectAssignments.flatMap((fa) => evaluationsByFormAssignment.get(fa.id) ?? []);
    const totalEvaluations = projectAssignments.reduce((sum, fa) => sum + fa.gradedEvaluators.length, 0);
    const completedEvaluations = evaluations.filter((e) => e.status === "completed").length;
    const hasOngoing = evaluations.some((e) => ONGOING_STATUSES.includes(e.status));

    const sessionIds = [
      ...new Set(
        sessionAssignments
          .filter((a) => projectAssignmentIds.has(a.formAssignmentId))
          .map((a) => a.eventSessionId)
      ),
    ];

    return {
      id: project.id,
      name: project.name,
      description: project.description,
      avatarUrl: project.avatarUrl,
      groupMembers: project.groupMembers,
      disciplines: project.compactDisciplines ?? [],
      sessionIds,
      totalEvaluations,
      completedEvaluations,
      evaluationState: resolveLiveProjectState({ totalEvaluations, completedEvaluations, hasOngoing }),
      isAssignedToMe: projectAssignments.some((fa) =>
        fa.gradedEvaluators.some((ev) => ev.userId === MOCK_CURRENT_EVALUATOR_ID)
      ),
    };
  });
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function matchesSearch(project: LiveEventProjectItem, search: string): boolean {
  const term = normalizeText(search.trim());
  if (!term) return true;
  const haystack = [
    project.name,
    project.description ?? "",
    ...project.disciplines.map((d) => d.name),
    ...project.groupMembers.map((m) => m.name),
  ];
  return haystack.some((text) => normalizeText(text).includes(term));
}

function progressRatio(project: LiveEventProjectItem): number {
  return project.totalEvaluations === 0 ? 0 : project.completedEvaluations / project.totalEvaluations;
}

const SORTERS: Record<LiveProjectSortType, (a: LiveEventProjectItem, b: LiveEventProjectItem) => number> = {
  nameAsc: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
  nameDesc: (a, b) => b.name.localeCompare(a.name, "pt-BR"),
  progressDesc: (a, b) => progressRatio(b) - progressRatio(a) || a.name.localeCompare(b.name, "pt-BR"),
  progressAsc: (a, b) => progressRatio(a) - progressRatio(b) || a.name.localeCompare(b.name, "pt-BR"),
};

function buildSummary(projects: LiveEventProjectItem[]): LiveEventProjectSummary {
  const countByState = (state: LiveEventProjectItem["evaluationState"]) =>
    projects.filter((p) => p.evaluationState === state).length;

  return {
    total: projects.length,
    completed: countByState("completed"),
    inProgress: countByState("in_progress"),
    pending: countByState("pending"),
    unassigned: countByState("unassigned"),
  };
}

function buildFacets(projects: LiveEventProjectItem[]): LiveEventProjectFacets {
  const disciplines = new Map<string, LiveEventProjectItem["disciplines"][number]>();
  const sessionIds = new Set<string>();
  for (const project of projects) {
    project.disciplines.forEach((d) => disciplines.set(d.id, d));
    project.sessionIds.forEach((id) => sessionIds.add(id));
  }

  const sessions = buildLiveOccurrences(new Date())
    .filter((occurrence) => sessionIds.has(occurrence.id))
    .map((occurrence) => ({ id: occurrence.id, title: occurrence.meta?.title ?? "Sessão" }));

  return {
    disciplines: [...disciplines.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    sessions,
  };
}

// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventProjects(
  eventId: string,
  opts: LiveEventProjectsQuery & { page?: number; pageSize?: number }
): Promise<LiveEventProjectsPage> {
  void eventId;
  const { page = 1, pageSize = 20, scope, sort, search, disciplineId, sessionId, state } = opts;

  await new Promise((resolve) => setTimeout(resolve, 800));

  const inScope = buildAllProjectItems().filter((p) => scope === "all" || p.isAssignedToMe);

  const filtered = inScope
    .filter((p) => !search || matchesSearch(p, search))
    .filter((p) => !disciplineId || p.disciplines.some((d) => d.id === disciplineId))
    .filter((p) => !sessionId || p.sessionIds.includes(sessionId))
    .filter((p) => !state || p.evaluationState === state)
    .sort(SORTERS[sort]);

  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    summary: buildSummary(inScope),
    facets: buildFacets(inScope),
  };
}

// eventId não é usado hoje (mock cobre um único evento) — mantido na
// assinatura para bater com a forma de um futuro endpoint real.
export async function fetchLiveEventProjectById(
  eventId: string,
  projectId: string
): Promise<LiveEventProjectItem | null> {
  void eventId;
  await new Promise((resolve) => setTimeout(resolve, 500));

  return buildAllProjectItems().find((p) => p.id === projectId) ?? null;
}
