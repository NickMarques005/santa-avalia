export const LocalStorageKeys = {
  PREFERRED_THEME: "preferred_theme",
  PERSISTED_FORMS: "persisted_forms",
  ONBOARDING_SEEN: "onboarding_seen",
  PREFERRED_LOCALE: "preferred_locale",
  USER_SETTINGS: "user_settings",
} as const;

export type LocalStorageKey = typeof LocalStorageKeys[keyof typeof LocalStorageKeys];