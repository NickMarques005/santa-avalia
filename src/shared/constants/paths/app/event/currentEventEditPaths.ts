import { EventPaths, CompleteEventPaths } from "./eventPaths";

const EDIT_ROUTE = EventPaths.EDIT_PREFIX;
const SLUG_EDIT_ROOT = `${EDIT_ROUTE}/:slug`;

export const CurrentEventEditSubPaths = {
  GENERAL: "geral",
  RESOURCES: "recursos",
  INFO: "info",
  MEMBERS: "membros",
  CHAT: "chat",
  ACTIVITIES: "atividades",
  TASKS: "tarefas",
  SETTINGS: "configuracoes",
} as const;

export const CurrentEventEditPaths = {
  EDIT_ROUTE,
  ROOT: SLUG_EDIT_ROOT,
  ...CurrentEventEditSubPaths,
} as const;

type Key = keyof typeof CurrentEventEditPaths;

const BASE_WITH_SLASH = `${CompleteEventPaths.EDIT_PREFIX}/:slug`;

export const CompleteCurrentEventEditPaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventEditPaths).map(([k, v]) => {
    if (k === "ROOT") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;