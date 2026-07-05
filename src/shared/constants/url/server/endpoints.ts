export const AUTH_ENDPOINTS = {
  CHECK_ACCOUNT: "auth/check-account",
  SIGN_UP: "auth/sign-up",
  CREATE_SESSION: "auth/session",
  SIGN_OUT: "auth/sign-out",
  VERIFY_ACCOUNT: "auth/verify-account",
  RESEND_VERIFICATION: "auth/resend-verification",
  SSO_SIGN_UP: "auth/sso/sign-up",
  SSO_SIGN_IN: "auth/sso/sign-in",
  REQUEST_PASSWORD_RESET: "auth/password/request-reset",
  VALIDATE_RESET_PASSWORD_TOKEN: "auth/password/validate-token",
  CHANGE_PASSWORD: "auth/password/change",
  GET_CUSTOM_TOKEN: "auth/token/custom",
  REQUEST_REACTIVATION_TOKEN: "auth/reactivation/request-token",
  CONFIRM_REACTIVATION_TOKEN: "auth/reactivation/confirm",
};

export const ADMIN_ENDPOINTS = {
  // User Management — /admin/users
  LIST_USERS: "admin/users",
  CREATE_USER: "admin/users",
  GET_USER_STATS: "admin/users/stats",
  GET_USER_BY_ID: (id: string) => `admin/users/${id}`,
  UPDATE_USER: (id: string) => `admin/users/${id}`,
  REMOVE_USER_TO_TRASH: (id: string) => `admin/users/${id}`,
  REMOVE_MANY_USERS_TO_TRASH: "admin/users/batch", // DELETE

  // Users Bin — /admin/users/bin
  LIST_BIN_USERS: "admin/users/bin",
  EMPTY_BIN: "admin/users/bin", // DELETE /
  RESTORE_USER: (id: string) => `admin/users/bin/${id}/restore`,
  PERMANENT_DELETE_USER: (id: string) => `admin/users/bin/${id}`,
  RESTORE_MANY_BIN_USERS: "admin/users/bin/batch/restore", // PATCH
  PERMANENT_DELETE_MANY_BIN_USERS: "admin/users/bin/batch", // DELETE
  RESTORE_ALL_USERS: "admin/users/bin/restore-all", // PATCH

  // Requests — /admin/requests
  LIST_REQUESTS: "admin/requests",
  GET_REQUEST_BY_ID: (id: string) => `admin/requests/${id}`,
  APPROVE_REQUEST: (id: string) => `admin/requests/${id}/approve`,
  REJECT_REQUEST: (id: string) => `admin/requests/${id}/reject`,
  DELETE_REQUEST: (id: string) => `admin/requests/${id}`,
  APPROVE_MANY_REQUESTS: "admin/requests/batch/approve", // PATCH
  DELETE_MANY_REQUESTS: "admin/requests/batch", // DELETE
  GET_PENDING_REQUEST_COUNT: "admin/requests/pending-count",
};

export const USER_ENDPOINTS = {
  GET_USER_DATA: "user/me",
  CHECK_CURRENT_SESSION: "user/check",
  GET_COLLABORATORS: "user/collaborators",
  GET_SUGGESTED_COLLABORATORS: "user/collaborators/suggested",
  GET_PROFILE: "user/profile",
  COMPLETE_WELCOME_POPUP: "user/me/static-popups/welcome",
};

// Notificações — /notifications
export const NOTIFICATION_ENDPOINTS = {
  LIST: "notifications",
  MARK_BATCH_READ: "notifications/read-batch",
  MARK_READ: (id: string) => `notifications/${id}/read`,
  MARK_ALL_READ: "notifications/read-all",
  UNREAD_COUNT: "notifications/unread-count",
} as const;

// Solicitações — /requests
export const REQUEST_ENDPOINTS = {
  LIST_MY: "requests/my",
  CREATE_ROLE_CHANGE: "requests/role-change",
  REQUEST_ACCOUNT_VALIDATION: "requests/account-validation",
  CREATE_EVENT_ACCESS: "requests/event-access",
  CREATE_PROJECT_EVALUATION: "requests/project-evaluation",
};

export const EVENT_ENDPOINTS = {
  GET_EVENTS: "events",
  GET_EVENT_BY_ID: (id: string) => `events/${id}`,
  GET_EVENT_BY_SLUG: (slug: string) => `events/slug/${slug}`,
  CREATE_EVENT: "events",
  UPDATE_EVENT: (id: string) => `events/${id}`,
  DELETE_EVENT: (id: string) => `events/${id}`,
  FEATURED: "events/featured",
  GET_MY_EVENTS: "events/me",
  GET_MY_EVENTS_CALENDAR: "events/me/calendar",
  GET_MY_EVENTS_AWAITING_DATE: "events/me/awaiting-date",
  AVAILABLE: "events/available",
  AVAILABLE_HIGHLIGHTS: "events/available/highlights",
  VIEW_BY_SLUG: (slug: string) => `events/view/${slug}`,
  MEMBERS: (id: string) => `events/${id}/members`,
};

export const FORM_ENDPOINTS = {};

export const EVALUATION_ENDPOINTS = {};

export const TEMPLATE_DISCIPLINE_ENDPOINTS = {
  BASE: "templates/disciplines",
  LIST: "templates/disciplines", // GET ?page=&limit=&search=&templateType=&tags=&includeArchived=&includeDeleted=
  CREATE: "templates/disciplines", // POST
  GET_BY_ID: (id: string) => `templates/disciplines/${id}`, // GET
  UPDATE: (id: string) => `templates/disciplines/${id}`, // PATCH
  INCREMENT_USAGE: (id: string) =>
    `templates/disciplines/${id}/increment-usage`, // POST
  ARCHIVE: (id: string) => `templates/disciplines/${id}/archive`, // POST
  UNARCHIVE: (id: string) => `templates/disciplines/${id}/unarchive`, // POST
  DELETE: (id: string) => `templates/disciplines/${id}`, // DELETE (hard via ?hard=true)
};

export const TEMPLATE_FORM_ENDPOINTS = {};

export const TEMPLATE_REPORT_ENDPOINTS = {};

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
  // POST /storage/upload — upload de qualquer imagem para temp/
  UPLOAD_IMAGE: "storage/upload",
  // DELETE /storage/image?imageId= — remove imagem pelo publicId
  DELETE_IMAGE: "storage/image",
};

// Endpoints futuros para relatórios (Cloudflare R2) — a implementar
// export const REPORT_FILE_ENDPOINTS = {
//   UPLOAD:   "reports/files/upload",
//   DOWNLOAD: (reportId: string) => `reports/${reportId}/download`,
//   DELETE:   (reportId: string) => `reports/${reportId}/file`,
// };
