// Chaves (queryKeys) para usar com react-query: sempre manter como array readonly
export const CacheKeys = {
  EVENTS: ["events"] as const,
  CURRENT_MY_EVENT: ["current-my-event"] as const,
  CURRENT_EVENT_SLUG: (slug: string) => ["current-event-slug", slug] as const,
  PENDING: ["pending"] as const,
  AUTH: ["auth"] as const,
  SESSION: ["session"] as const,
  COLLABORATORS: ["collaborators"] as const,
  PROFILE: ["profile"] as const,
  SUGGESTED_COLLABORATORS: ["suggested-collaborators"] as const,
  USER: ["user"] as const,
  EVENTS_PAGED: (page = 1) => ["events", "paged", String(page)] as const,
} as const;

export type QueryKey = readonly unknown[];

export const asQueryKey = (key: QueryKey): QueryKey => key;