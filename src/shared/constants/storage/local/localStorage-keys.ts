export const LocalStorageKeys = {
  PREFERRED_THEME: "preferred_theme",
  PERSISTED_FORMS: "persisted_forms",
  ONBOARDING_SEEN: "onboarding_seen",
  PREFERRED_LOCALE: "preferred_locale",
  USER_SETTINGS: "user_settings",
  USER_THEME: 'user-theme',
  FORM_PREVIEW_DRAFT: 'form-preview-draft',
  FORM_PREVIEW_RESULT: 'form-preview-result',
} as const;

export type LocalStorageKey = typeof LocalStorageKeys[keyof typeof LocalStorageKeys];

export const getFormPreviewDraftKey = (formId: string): string => {
  return `${LocalStorageKeys.FORM_PREVIEW_DRAFT}-${formId}`;
};

export const getFormPreviewResultKey = (formId: string): string => {
  return `${LocalStorageKeys.FORM_PREVIEW_RESULT}-${formId}`;
};