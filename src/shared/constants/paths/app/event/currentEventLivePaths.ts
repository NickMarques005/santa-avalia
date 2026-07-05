import { EventPaths, CompleteEventPaths } from "./eventPaths";

const LIVE_ROUTE = EventPaths.LIVE_PREFIX;
const SLUG_LIVE_ROOT = `${LIVE_ROUTE}/:slug`;

export const CurrentEventLiveSubPaths = {
  DASHBOARD: "", // root
  PROJECTS: "projetos",
  EVALUATIONS: "avaliacoes",
  REPORTS: "relatorios",
} as const;

export const CurrentEventLivePaths = {
  LIVE_ROUTE,
  ROOT: SLUG_LIVE_ROOT,
  ...CurrentEventLiveSubPaths,
} as const;

type Key = keyof typeof CurrentEventLivePaths;

const BASE_WITH_SLASH = `${CompleteEventPaths.LIVE_PREFIX}/:slug`;

export const CompleteCurrentEventLivePaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventLivePaths).map(([k, v]) => {
    if (k === "ROOT" || v === "") {
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;