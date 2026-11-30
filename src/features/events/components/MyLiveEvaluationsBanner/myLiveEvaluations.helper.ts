import type { IconType } from "react-icons";
import { LuCalendarClock } from "react-icons/lu";
import type { AlertMessageVariant } from "@/shared/components/feedback/message/AlertMessage/types";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import { formatCount } from "@/shared/utils/string/pluralize";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";

export interface MyLiveEvaluationsCounts {
  total: number;
  // Enviadas (inclusive descartadas) + finalizadas sem nota (não compareceu / não avaliada).
  finished: number;
  noGrade: number;
  inProgress: number;
  overdue: number;
  available: number;
  scheduled: number;
  // Início da próxima sessão com avaliação minha ainda agendada.
  nextStartsAt: string | null;
}

// Só as linhas do próprio avaliador (com colegas visíveis, o vínculo traz as dos outros também).
export function countMyLiveEvaluations(groups: OccurrenceEvaluationGroup[], userId: string): MyLiveEvaluationsCounts {
  const counts: MyLiveEvaluationsCounts = {
    total: 0, finished: 0, noGrade: 0, inProgress: 0, overdue: 0, available: 0, scheduled: 0, nextStartsAt: null,
  };
  groups.forEach((group) =>
    group.projects.forEach((project) =>
      project.formAssignments.forEach((assignment) =>
        assignment.evaluators.forEach((row) => {
          if (row.evaluator.userId !== userId) return;
          const status = row.evaluation?.status ?? "scheduled";
          counts.total += 1;
          if (status === "completed") counts.finished += 1;
          else if (status === "no_show" || status === "not_evaluated") {
            counts.finished += 1;
            counts.noGrade += 1;
          } else if (status === "in_progress") counts.inProgress += 1;
          else if (status === "overdue") counts.overdue += 1;
          else if (status === "available") counts.available += 1;
          else {
            counts.scheduled += 1;
            const startsAt = group.occurrence.startsAt;
            if (!group.isUnassigned && (!counts.nextStartsAt || startsAt < counts.nextStartsAt)) counts.nextStartsAt = startsAt;
          }
        }),
      ),
    ),
  );
  return counts;
}

export interface MyLiveEvaluationsBannerState {
  variant: AlertMessageVariant;
  title: string;
  description: string;
  icon?: IconType;
}

// Prioridade: tudo feito → atrasadas → dá para avaliar agora → só agendadas. Sem avaliação minha: nada.
export function describeMyLiveEvaluations(counts: MyLiveEvaluationsCounts): MyLiveEvaluationsBannerState | null {
  const { total, finished, noGrade, inProgress, overdue, available, scheduled, nextStartsAt } = counts;
  if (total === 0) return null;

  if (finished === total) {
    return {
      variant: "success",
      title: "Tudo concluído",
      description: `Você finalizou ${total === 1 ? "sua avaliação" : `suas ${total} avaliações`}${
        noGrade > 0 ? ` (${noGrade} sem nota: grupo não compareceu ou não avaliada)` : ""
      }.`,
    };
  }

  const remaining = total - finished;
  const parts = [
    available > 0 ? `${formatCount(available, "disponível", "disponíveis")} agora` : null,
    inProgress > 0 ? `${inProgress} em andamento` : null,
    overdue > 0 ? formatCount(overdue, "atrasada", "atrasadas") : null,
    scheduled > 0 ? formatCount(scheduled, "agendada", "agendadas") : null,
    `${finished} de ${total} ${total === 1 ? "finalizada" : "finalizadas"}`,
  ].filter((part): part is string => part !== null);

  if (overdue > 0) {
    return {
      variant: "warning",
      title: `Você tem ${formatCount(overdue, "avaliação atrasada", "avaliações atrasadas")}`,
      description: parts.join(" · "),
    };
  }

  if (available + inProgress > 0) {
    return {
      variant: "info",
      title: `${remaining === 1 ? "Falta" : "Faltam"} ${formatCount(remaining, "avaliação", "avaliações")}`,
      description: parts.join(" · "),
    };
  }

  const next = nextStartsAt ? formatScheduledDateTime(nextStartsAt) : "";
  return {
    variant: "info",
    icon: LuCalendarClock,
    title: `${formatCount(scheduled, "avaliação agendada", "avaliações agendadas")}`,
    description: [next ? `Próxima sessão: ${next}` : "Elas abrem quando a sessão do projeto começar", ...parts.slice(-1)].join(" · "),
  };
}
