import { CompleteEventPaths } from "./eventPaths";

const VIEW_ROUTE = ":id";

export const CurrentEventViewSubPaths = {
  GENERAL: "geral",
  PROJECTS: "projetos",
  MEMBERS: "membros",
  ACTIVITIES: "atividades",
  REPORTS: "relatorios",
  SESSIONS: "sessoes",
} as const;

export const CurrentEventViewPaths = {
  VIEW_ROUTE,
  ...CurrentEventViewSubPaths,
} as const;

type Key = keyof typeof CurrentEventViewPaths;

const BASE_WITH_SLASH = CompleteEventPaths.ID_ROUTE; // "/app/eventos/:id"

export const CompleteCurrentEventViewPaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventViewPaths).map(([k, v]) => {
    if (k === "VIEW_ROUTE") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;