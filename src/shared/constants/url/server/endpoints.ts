export const AUTH_ENDPOINTS = {
  CHECK_ACCOUNT: 'auth/check-account',
  SIGN_UP: 'auth/sign-up',
  CREATE_SESSION: 'auth/session',
  SIGN_OUT: 'auth/sign-out',
  VERIFY_ACCOUNT: 'auth/verify-account',
  RESEND_VERIFICATION: 'auth/resend-verification',
  SSO_SIGN_UP: 'auth/sso/sign-up',
  SSO_SIGN_IN: 'auth/sso/sign-in',
  REQUEST_PASSWORD_RESET: "auth/password/request-reset",
  VALIDATE_RESET_PASSWORD_TOKEN: "auth/password/validate-token",
  CHANGE_PASSWORD: "auth/password/change",
  GET_CUSTOM_TOKEN: "auth/token/custom"
};

export const USER_ENDPOINTS = {
  GET_USER_DATA: 'user/me',
  CHECK_CURRENT_SESSION: 'user/check',
  GET_COLLABORATORS: 'user/collaborators',
  GET_SUGGESTED_COLLABORATORS: 'user/collaborators/suggested',
  GET_PROFILE: 'user/profile'
};

export const EVENT_ENDPOINTS = {
  GET_EVENTS: 'events',
  GET_EVENT_BY_ID: (id: string) => `events/${id}`,
  GET_EVENT_BY_SLUG: (slug: string) => `events/slug/${slug}`,
  CREATE_EVENT: 'events',
  UPDATE_EVENT: (id: string) => `events/${id}`,
  DELETE_EVENT: (id: string) => `events/${id}`,
}

export const FORM_ENDPOINTS = {

}

export const EVALUATION_ENDPOINTS = {

}

export const TEMPLATE_DISCIPLINE_ENDPOINTS = {
  BASE: "templates/disciplines",
  LIST: "templates/disciplines", // GET ?page=&limit=&search=&templateType=&tags=&includeArchived=&includeDeleted=
  CREATE: "templates/disciplines", // POST
  GET_BY_ID: (id: string) => `templates/disciplines/${id}`, // GET
  UPDATE: (id: string) => `templates/disciplines/${id}`, // PATCH
  INCREMENT_USAGE: (id: string) => `templates/disciplines/${id}/increment-usage`, // POST
  ARCHIVE: (id: string) => `templates/disciplines/${id}/archive`, // POST
  UNARCHIVE: (id: string) => `templates/disciplines/${id}/unarchive`, // POST
  DELETE: (id: string) => `templates/disciplines/${id}`, // DELETE (hard via ?hard=true)
};

export const TEMPLATE_FORM_ENDPOINTS = {

}

export const TEMPLATE_REPORT_ENDPOINTS = {

}

export const SETTINGS_ENDPOINTS = {
  // Perfil
  UPDATE_PROFILE: "settings/profile",
  DELETE_PROFILE_PICTURE: "settings/profile/avatar",
  // Conta
  CHANGE_USERNAME: "settings/account/username",
  DELETE_ACCOUNT: "settings/account",
  // Senha
  CHANGE_PASSWORD: "settings/password",
  // Providers
  GET_LOGIN_PROVIDERS: "settings/providers",
  UNLINK_PROVIDER: "settings/providers/unlink",
  LINK_PROVIDER: "settings/providers/link",
  // Sessões
  GET_USER_SESSIONS: "settings/sessions",
  REVOKE_USER_SESSION: "settings/sessions",
  REVOKE_ALL_EXCEPT_CURRENT_SESSION: "settings/sessions",
};

export const STORAGE_ENDPOINTS = {
  DELETE_TEMP_IMAGE: "storage/images/temp"
};