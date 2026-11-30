import type { EvaluationStatus } from "../../../shared/types/evaluation/evaluation.types";

// Resposta de `GET /evaluations/mine/section` — o servidor decide o estado (live > upcoming > done > empty) e monta o conteúdo.
export type MyEvaluationsSectionState = "live" | "upcoming" | "done" | "empty";

export interface MyEvaluationsSectionItem {
  id: string;
  projectName: string | null;
  projectImageUrl: string | null;
  formTitle: string | null;
  eventId: string;
  eventName: string | null;
  status: EvaluationStatus;
  answeredCount: number;
  questionsTotal: number;
  startsAt: string | null; // abertura (sessão → agendamento → início do evento)
  endsAt: string | null; // fim da janela da sessão
  deadlineAt: string | null; // fim vigente do evento
  sessionTitle: string | null;
  sessionLocation: string | null;
  submittedAt: string | null; // só concluídas
}

export interface MyEvaluationsSectionKpis {
  openNowCount: number;
  nextDeadlineAt: string | null;
  mainEventProgress: { completed: number; total: number } | null;
  next7dCount: number;
  upcomingProjectsCount: number;
  completedProjectsCount: number;
  completedEventsCount: number;
  lastSubmitted: { at: string; projectName: string | null; eventName: string | null } | null;
  // done: balanço só do evento mais recente — perdidas de eventos antigos não viram pendência eterna.
  lastEvent: { eventId: string; eventName: string | null; completed: number; total: number; missed: number } | null;
}

export interface MyEvaluationsSection {
  state: MyEvaluationsSectionState;
  counts: { total: number; completed: number };
  main: MyEvaluationsSectionItem | null;
  items: MyEvaluationsSectionItem[];
  kpis: MyEvaluationsSectionKpis;
}
