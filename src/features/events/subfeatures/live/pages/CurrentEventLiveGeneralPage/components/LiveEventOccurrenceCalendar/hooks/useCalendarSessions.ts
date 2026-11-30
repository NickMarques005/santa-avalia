import { useMemo, useRef } from "react";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import { useGetLiveEvaluationGroups } from "@/features/events/subfeatures/live/services";
import { computeLiveSessionOverview } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import { resolveSessionStatus } from "../helpers/resolveSessionStatus";
import { sessionDayKey } from "../helpers/calendarGrid";
import type { CalendarSession, CalendarSessionBase, CalendarSessionEvaluator, CalendarSessionProject } from "../types";

const isActiveOccurrence = (occurrence: Occurrence) =>
  occurrence.status !== "cancelled" && occurrence.status !== "superseded";

function buildSessionBase(occurrence: Occurrence, group?: OccurrenceEvaluationGroup): CalendarSessionBase {
  const overview = group ? computeLiveSessionOverview(group) : null;

  const projects: CalendarSessionProject[] = (group?.projects ?? []).map((project, index) => {
    const progress = overview?.projects[index];
    const members = project.groupMembers ?? [];
    return {
      id: project.projectId,
      name: project.projectName,
      coverUrl: project.projectImageUrl ?? undefined,
      disciplines: (project.disciplines ?? []).map((discipline) => discipline.name),
      groupSize: members.length,
      leaderName: members.find((member) => member.isLeader)?.name,
      evaluationsDone: progress?.completedEvaluations ?? 0,
      evaluationsTotal: progress?.totalEvaluations ?? 0,
      projectStatus: progress?.state ?? "unassigned",
    };
  });

  // Avaliadores da sessao = uniao (sem duplicar) dos avaliadores de todos os vinculos dos projetos dela
  const evaluators = new Map<string, CalendarSessionEvaluator>();
  for (const project of group?.projects ?? []) {
    for (const assignment of project.formAssignments) {
      for (const row of assignment.evaluators) {
        const entry = evaluators.get(row.evaluator.userId) ?? {
          userId: row.evaluator.userId,
          name: row.evaluator.name,
          avatarUrl: row.evaluator.avatarUrl,
          evaluationsDone: 0,
          evaluationsAssigned: 0,
        };
        entry.evaluationsAssigned += 1;
        if (row.evaluation?.status === "completed") entry.evaluationsDone += 1;
        evaluators.set(entry.userId, entry);
      }
    }
  }

  return {
    id: occurrence.id,
    title: occurrence.meta?.title ?? "Sessão",
    startsAt: occurrence.startsAt,
    endsAt: occurrence.endsAt,
    projects,
    evaluators: [...evaluators.values()],
    evaluationsDone: overview?.completedEvaluations ?? 0,
    evaluationsTotal: overview?.totalEvaluations ?? 0,
  };
}

interface CalendarRange {
  startKey: string;
  endKey: string;
}

// View-model das sessoes da faixa visivel. Uma query por evento (a mesma da aba Avaliacoes — mantida em dia pelo
// socket do live), nunca por celula. A parte estrutural so recalcula com os dados/faixa; o status (que depende de
// `now`) reaproveita o objeto anterior quando nao mudou, pra que os cards memoizados nao re-renderizem a cada tick.
export function useCalendarSessions(
  eventId: string | undefined,
  range: CalendarRange,
  occurrences: Occurrence[],
  timezone: string,
  now: number,
) {
  const query = useGetLiveEvaluationGroups({ eventId });
  const rawGroups = query.data?.data?.groups;

  const bases = useMemo(() => {
    const groupById = new Map((rawGroups ?? []).map((group) => [group.occurrence.id, group]));
    return occurrences
      .filter((occurrence) => {
        if (!isActiveOccurrence(occurrence)) return false;
        const day = sessionDayKey(occurrence.startsAt, timezone);
        return day >= range.startKey && day <= range.endKey;
      })
      .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
      .map((occurrence) => buildSessionBase(occurrence, groupById.get(occurrence.id)));
  }, [occurrences, rawGroups, range.startKey, range.endKey, timezone]);

  const cacheRef = useRef(new Map<string, { base: CalendarSessionBase; session: CalendarSession }>());

  const sessions = useMemo(() => {
    const next = new Map<string, { base: CalendarSessionBase; session: CalendarSession }>();
    const result = bases.map((base) => {
      const status = resolveSessionStatus(base, now);
      const previous = cacheRef.current.get(base.id);
      const session =
        previous && previous.base === base && previous.session.status === status
          ? previous.session
          : { ...base, status };
      next.set(base.id, { base, session });
      return session;
    });
    cacheRef.current = next;
    return result;
  }, [bases, now]);

  return { sessions, isLoading: query.isLoading };
}
