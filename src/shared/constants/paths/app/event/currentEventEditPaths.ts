import { EventPaths, CompleteEventPaths } from "./eventPaths";

const EDIT_ROUTE = EventPaths.EDIT_PREFIX;
const ID_EDIT_ROOT = `${EDIT_ROUTE}/:id`;

export const CurrentEventEditSubPaths = {
  GENERAL: "geral",
  RESOURCES: "recursos",
  INFO: "info",
  MEMBERS: "membros",
  // Sub-página de Membros (não é aba própria na tab bar) — convites
  // pendentes/solicitações do evento.
  MEMBER_INVITATIONS: "membros/convites",
  ACTIVITIES: "atividades",
  TASKS: "tarefas",
  SETTINGS: "configuracoes",
  MANAGEMENT: "gestao",
  SESSIONS: "sessoes",
} as const;

export const CurrentEventEditPaths = {
  EDIT_ROUTE,
  ROOT: ID_EDIT_ROOT,
  ...CurrentEventEditSubPaths,
} as const;

type Key = keyof typeof CurrentEventEditPaths;

const BASE_WITH_SLASH = `${CompleteEventPaths.EDIT_PREFIX}/:id`;

export const CompleteCurrentEventEditPaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventEditPaths).map(([k, v]) => {
    if (k === "ROOT") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;