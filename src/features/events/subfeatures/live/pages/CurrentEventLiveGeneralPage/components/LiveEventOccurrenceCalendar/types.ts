import type { LiveSessionProjectState } from "@/features/events/types/event.live.overview.types";

// Status derivado do relogio — nunca persistido.
export type SessionCalendarStatus = "finished" | "live" | "scheduled";

export interface CalendarSessionProject {
  id: string;
  name: string;
  coverUrl?: string;
  disciplines: string[];
  groupSize: number;
  leaderName?: string;
  evaluationsDone: number;
  evaluationsTotal: number;
  // Estado agregado do projeto NA sessao (resolveLiveProjectState)
  projectStatus: LiveSessionProjectState;
}

export interface CalendarSessionEvaluator {
  userId: string;
  name: string;
  avatarUrl?: string;
  evaluationsDone: number;
  evaluationsAssigned: number;
}

export interface CalendarSession {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  status: SessionCalendarStatus;
  projects: CalendarSessionProject[];
  evaluators: CalendarSessionEvaluator[];
  evaluationsDone: number;
  evaluationsTotal: number;
}

export type CalendarSessionBase = Omit<CalendarSession, "status">;

// Alvo do hover card: uma sessao ou a lista do dia ("+N mais").
export interface CalendarCardTarget {
  kind: "session" | "day";
  id: string;
}

export type CalendarPreviewMode = "hover" | "focus" | "activate";
