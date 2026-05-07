import AppPaths from "../appPaths";
import { EventPaths } from "./eventPaths";

const EDIT_ROUTE = "editor";
const SLUG_EDIT_ROOT = `${EDIT_ROUTE}/:slug`; // relative piece (no leading slash)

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

// base completo: app/eventos/editar/:slug
const BASE = `${AppPaths.ROOT}/${EventPaths.ROOT}/${SLUG_EDIT_ROOT}`; // no leading slash
const BASE_WITH_SLASH = `/${BASE}`;

export const CompleteCurrentEventEditPaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventEditPaths).map(([k, v]) => {
    if (k === "ROOT") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;
