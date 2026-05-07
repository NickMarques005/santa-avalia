import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.EVENTS ?? "eventos";

export const EventPaths = {
  ROOT,
  SLUG_ROUTE: `${ROOT}/:slug`,
  EDIT_PREFIX: "editar",
  LIVE_PREFIX: "em-andamento",
} as const;

export type EventPathKey = keyof typeof EventPaths;

/**
 * CompleteEventPaths: caminhos completos com leading slash e com prefixo BASE_APP_PATH
 * - ROOT => "/app/eventos"
 * - SLUG_ROUTE => "/app/eventos/:slug"
 * - EDIT_PREFIX => "/app/eventos/editar"
 * - LIVE_PREFIX => "/app/eventos/em-andamento"
 */
export const CompleteEventPaths: Record<EventPathKey, string> = Object.fromEntries(
  Object.entries(EventPaths).map(([k, v]) => {
    if (k === "ROOT" || k === "SLUG_ROUTE") {
      return [k, `${BASE_APP_PATH}/${v}`];
    }
    return [k, `${BASE_APP_PATH}/${ROOT}/${v}`];
  })
) as Record<EventPathKey, string>;

export const getEventViewPath = (slug: string): string =>
  `${CompleteEventPaths.ROOT}/${slug}`;

export const getEventEditPath = (slug: string): string =>
  `${CompleteEventPaths.EDIT_PREFIX}/${slug}`;

export const getEventLivePath = (slug: string): string =>
  `${CompleteEventPaths.LIVE_PREFIX}/${slug}`;
