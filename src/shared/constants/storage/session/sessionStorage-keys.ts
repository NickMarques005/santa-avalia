export const SessionStorageKeys = {
  ROUTE_TOAST: "__route_toast",
  // exemplo: temporários usados durante navegação/hard reloads
  AUTH_TEMP: "__auth_temp",
  UPLOAD_DRAFTS: "__upload_drafts",
  UI_TEMP: "__ui_temp",
  LAST_INTENT: "__last_intent",
  FEATURE_FLAGS: "__feature_flags",
} as const;

export type SessionStorageKey = typeof SessionStorageKeys[keyof typeof SessionStorageKeys];