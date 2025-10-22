import { EventPaths } from "./eventPaths";

const LIVE_ROUTE = "em-andamento";
const SLUG_LIVE_ROOT = `${LIVE_ROUTE}/:slug`;

export const CurrentEventLiveSubPaths = {
  DASHBOARD: "", // dashboard is the root of the live route
  SESSIONS: "sessoes",
  ATTENDANCE: "presencas",
  CHAT: "chat",
  REPORTS: "relatorios",
} as const;

export const CurrentEventLivePaths = {
  LIVE_ROUTE,
  ROOT: SLUG_LIVE_ROOT,
  ...CurrentEventLiveSubPaths,
} as const;

type Key = keyof typeof CurrentEventLivePaths;

const BASE = `${EventPaths.ROOT}/${SLUG_LIVE_ROOT}`;
const BASE_WITH_SLASH = `/${BASE}`;

export const CompleteCurrentEventLivePaths: Record<Key, string> = Object.fromEntries(
  Object.entries(CurrentEventLivePaths).map(([k, v]) => {
    if (k === "ROOT" || v === "") {
      // DASHBOARD ("") should map to base root without extra slash
      return [k, BASE_WITH_SLASH];
    }
    return [k, `${BASE_WITH_SLASH}/${v}`];
  })
) as Record<Key, string>;
