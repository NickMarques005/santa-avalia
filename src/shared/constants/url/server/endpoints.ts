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
  ACCESS_POLICY: "auth/access-policy",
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

  // Regras de acesso (e-mail institucional) — GET/PATCH
  ACCESS_POLICY: "admin/access-policy",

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

  // Event Management — /admin/events
  LIST_EVENTS: "admin/events",
  GET_EVENT_MANAGEMENT_STATS: "admin/events/stats",
  ARCHIVE_EVENT: (id: string) => `admin/events/${id}/archive`, // PATCH
  UNARCHIVE_EVENT: (id: string) => `admin/events/${id}/unarchive`, // PATCH
  ARCHIVE_MANY_EVENTS: "admin/events/batch/archive", // PATCH
  UNARCHIVE_MANY_EVENTS: "admin/events/batch/unarchive", // PATCH
  REMOVE_EVENT_TO_TRASH: (id: string) => `admin/events/${id}`, // DELETE
  REMOVE_MANY_EVENTS_TO_TRASH: "admin/events/batch", // DELETE

  // Events Bin — /admin/events/bin
  LIST_BIN_EVENTS: "admin/events/bin",
  EMPTY_EVENTS_BIN: "admin/events/bin", // DELETE /
  RESTORE_EVENT: (id: string) => `admin/events/bin/${id}/restore`,
  PERMANENT_DELETE_EVENT: (id: string) => `admin/events/bin/${id}`,
  RESTORE_MANY_BIN_EVENTS: "admin/events/bin/batch/restore", // PATCH
  PERMANENT_DELETE_MANY_BIN_EVENTS: "admin/events/bin/batch", // DELETE
  RESTORE_ALL_EVENTS: "admin/events/bin/restore-all", // PATCH

  // Report Management — /admin/reports
  LIST_REPORTS: "admin/reports",
  GET_REPORT_MANAGEMENT_STATS: "admin/reports/stats",
  GET_REPORT_FILTER_OPTIONS: "admin/reports/filter-options",
  REMOVE_REPORT_TO_TRASH: (id: string) => `admin/reports/${id}`, // DELETE
  REMOVE_MANY_REPORTS_TO_TRASH: "admin/reports/batch", // DELETE
  REVOKE_MANY_REPORT_SHARES: "admin/reports/batch/revoke-shares", // POST
  RETRY_REPORT: (id: string) => `admin/reports/${id}/retry`, // POST

  // Logs — /admin/logs
  LIST_LOGS: "admin/logs",
  GET_LOG_SUMMARY: "admin/logs/summary",

  // Painel — /admin/dashboard
  GET_DASHBOARD_STATS: "admin/dashboard/stats",
  GET_DASHBOARD_EVALUATIONS_TIMELINE: "admin/dashboard/evaluations-timeline",
  GET_DASHBOARD_USER_ACTIVITY: "admin/dashboard/user-activity",
  GET_DASHBOARD_FORMS_OVERVIEW: "admin/dashboard/forms-overview",
  GET_DASHBOARD_PROJECTS_OVERVIEW: "admin/dashboard/projects-overview",
  GET_DASHBOARD_EVENTS_ATTENTION: "admin/dashboard/events-attention",
  GET_DASHBOARD_REPORTS_OVERVIEW: "admin/dashboard/reports-overview",

  // Sistema — /admin/system
  GET_SYSTEM_HEALTH: "admin/system/health",

  // Armazenamento — /admin/storage
  GET_STORAGE_OVERVIEW: "admin/storage/overview",
  BROWSE_STORAGE: "admin/storage/browse",
  GET_STORAGE_SIGNED_URL: "admin/storage/signed-url",
  GET_STORAGE_FILE_USAGES: "admin/storage/usages",
  SCAN_STORAGE_ORPHANS: "admin/storage/orphans",
  LIST_STORAGE_FILES: "admin/storage/files", // GET
  DELETE_STORAGE_FILES: "admin/storage/files", // DELETE

  // Reports Bin — /admin/reports/bin
  LIST_BIN_REPORTS: "admin/reports/bin",
  GET_BIN_REPORTS_STATS: "admin/reports/bin/stats",
  EMPTY_REPORTS_BIN: "admin/reports/bin", // DELETE /
  RESTORE_REPORT: (id: string) => `admin/reports/bin/${id}/restore`, // PATCH
  PERMANENT_DELETE_REPORT: (id: string) => `admin/reports/bin/${id}`, // DELETE
  RESTORE_MANY_BIN_REPORTS: "admin/reports/bin/batch/restore", // PATCH
  PERMANENT_DELETE_MANY_BIN_REPORTS: "admin/reports/bin/batch", // DELETE
  RESTORE_ALL_REPORTS: "admin/reports/bin/restore-all", // PATCH
};

export const USER_ENDPOINTS = {
  GET_USER_DATA: "user/me",
  CHECK_CURRENT_SESSION: "user/check",
  GET_COLLABORATORS: "user/collaborators",
  GET_SUGGESTED_COLLABORATORS: "user/collaborators/suggested",
  GET_RECENT_COLLABORATORS: "user/collaborators/recent",
  GET_PROFILE: "user/profile",
  GET_PROFILE_STATS: (username: string) => `user/profile/${encodeURIComponent(username)}/stats`,
  GET_PROFILE_EVENTS: (username: string) => `user/profile/${encodeURIComponent(username)}/events`,
  GET_PROFILE_DISCIPLINES: (username: string) => `user/profile/${encodeURIComponent(username)}/disciplines`,
  GET_PROFILE_MILESTONES: (username: string) => `user/profile/${encodeURIComponent(username)}/milestones`,
  COMPLETE_WELCOME_POPUP: "user/me/static-popups/welcome",
  ACCEPT_LEGAL: "user/me/legal/accept",
};

// Notificações — /notifications
export const NOTIFICATION_ENDPOINTS = {
  LIST: "notifications",
  DETAIL: (id: string) => `notifications/${id}`,
  MARK_BATCH_READ: "notifications/read-batch",
  MARK_READ: (id: string) => `notifications/${id}/read`,
  MARK_ALL_READ: "notifications/read-all",
  UNREAD_COUNT: "notifications/unread-count",
  EVENT_PROGRESS_UNSEEN: "notifications/event-progress/unseen",
  EVENT_PROGRESS_SEEN: "notifications/event-progress/seen",
  // Avisos que viram popup (apresentação começou/encerrou, resultados, cargo) — visto via MARK_BATCH_READ.
  POPUPS_UNSEEN: "notifications/popups/unseen",
  // Web Push (FCM)
  PUSH_DEVICES: "notifications/push/devices",
  PUSH_DEVICE: (id: string) => `notifications/push/devices/${id}`,
  PUSH_UNREGISTER: "notifications/push/devices/unregister",
  PUSH_TEST: "notifications/push/test",
} as const;

// Solicitações — /requests
export const REQUEST_ENDPOINTS = {
  LIST_MY: "requests/my",
  CREATE_ROLE_CHANGE: "requests/role-change",
  REQUEST_ACCOUNT_VALIDATION: "requests/account-validation",
};

export const EVENT_ENDPOINTS = {
  GET_EVENTS: "events",
  GET_EVENT_BY_ID: (id: string) => `events/${id}`,
  CREATE_EVENT: "events",
  UPDATE_EVENT_INFO: (id: string) => `events/${id}/info`,
  UPDATE_EVENT_SETTINGS: (id: string) => `events/${id}/settings`,
  DELETE_EVENT: (id: string) => `events/${id}`,
  ARCHIVE_EVENT: (id: string) => `events/${id}/archive`,
  UNARCHIVE_EVENT: (id: string) => `events/${id}/unarchive`,
  PUBLISH_READINESS: (id: string) => `events/${id}/publish-readiness`,
  PUBLISH_EVENT: (id: string) => `events/${id}/publish`,
  UNPUBLISH_EVENT: (id: string) => `events/${id}/unpublish`,
  UNPUBLISH_EVENT_EMERGENCY: (id: string) => `events/${id}/unpublish/emergency-override`,
  DUPLICATE_EVENT: (id: string) => `events/${id}/duplicate`,
  FEATURED: "events/featured",
  GET_MY_EVENTS: "events/me",
  GET_MY_RECENT_EVENTS: "events/me/recent", // GET ?limit — eventos que o usuário editou/em que entrou há pouco (widget da sidebar)
  GET_MY_LIVE_EVENTS: "events/me/live", // GET — eventos em andamento do usuário (widget global das sidebars)
  GET_MY_EVENTS_CALENDAR: "events/me/calendar",
  GET_MY_EVENTS_AWAITING_DATE: "events/me/awaiting-date",
  GET_ADDABLE_EVENTS: "events/me/addable", // GET ?targetUserId&search&page&limit — eventos onde o usuário atual pode adicionar/convidar o alvo
  AVAILABLE: "events/available",
  AVAILABLE_HIGHLIGHTS: "events/available/highlights",
  VIEW_BY_ID: (id: string) => `events/${id}/view`,
  // "Ver todos" de um recurso do resumo da view (paginado; mesma régua de acesso do /view)
  VIEW_RESOURCES: (id: string, type: string) =>
    `events/${id}/view/resources/${type}`,
  PROGRESS: (id: string) => `events/${id}/progress`,
  // Aba "Geral" da edição: contagens/variação dos recursos, distribuição de projetos e resumo de tarefas
  GENERAL: (id: string) => `events/${id}/general`,
  // Evento em andamento — casca do live + listagens de avaliação + alertas.
  LIVE: (id: string) => `events/${id}/live`,
  LIVE_EVALUATION_GROUPS: (id: string) => `events/${id}/live/evaluation-groups`, // GET ?evaluatorId
  LIVE_EVALUATIONS: (id: string) => `events/${id}/live/evaluations`, // GET ?scope&search&status&disciplineId&sessionId&page&pageSize&asOf
  LIVE_PROJECTS: (id: string) => `events/${id}/live/projects`, // GET ?scope&sort&search&disciplineId&sessionId&state&page&pageSize
  LIVE_PROJECT: (id: string, projectId: string) => `events/${id}/live/projects/${projectId}`,
  LIVE_PROJECT_SESSIONS: (id: string, projectId: string) =>
    `events/${id}/live/projects/${projectId}/sessions`,
  LIVE_ACTIVE_EVALUATIONS: (id: string) => `events/${id}/live/active-evaluations`, // GET ?limit
  LIVE_ALERTS: (id: string) => `events/${id}/live/alerts`, // GET (só gestor)
  POST_EVENT: (id: string) => `events/${id}/post-event`, // GET — resultado por papel, engajamento, participação
  POST_EVENT_PROJECTS: (id: string) => `events/${id}/post-event/projects`, // GET ?search&coverage&page&pageSize (gestão)
  // Ciclo de vida manual — a permissão é canPublish (live: permissions.canManageLifecycle). O estado
  // (`GET events/:id/lifecycle`) já vem na casca do live (`EventLiveData.lifecycle`), sem endpoint próprio aqui.
  START_EVENT: (id: string) => `events/${id}/start`,
  CLOSE_PREVIEW: (id: string) => `events/${id}/close-preview`, // GET — o que o encerramento faz agora
  COMPLETE_EVENT: (id: string) => `events/${id}/complete`, // POST { acknowledgePending? }
  EXTEND_EVENT: (id: string) => `events/${id}/extend`, // POST { newEndAt, reason }
  CANCEL_EVENT: (id: string) => `events/${id}/cancel`, // POST { reason }
  REOPEN_EVENT: (id: string) => `events/${id}/reopen`, // POST — retira o cancelamento (volta a rascunho)
  // Pós-evento: liberar/retirar os resultados do público — mesma permissão do ciclo de vida (canPublish).
  PUBLISH_RESULTS: (id: string) => `events/${id}/results/publish`, // POST
  UNPUBLISH_RESULTS: (id: string) => `events/${id}/results/unpublish`, // POST
  MEMBERS: (id: string) => `events/${id}/members`,
  MEMBERS_ENGAGEMENT: (id: string) => `events/${id}/members/engagement`,
  ADD_MEMBERS: (id: string) => `events/${id}/members`,
  MEMBER: (id: string, memberId: string) => `events/${id}/members/${memberId}`,
  SET_ORGANIZER: (id: string) => `events/${id}/organizers`,
  REMOVE_ORGANIZER: (id: string, memberId: string) =>
    `events/${id}/organizers/${memberId}`,
  LEAVE: (id: string) => `events/${id}/leave`,
  SAVE_EVENT: (id: string) => `events/${id}/save`,
  GET_SAVED_EVENTS: "events/saved",
};

// Convites/solicitações de entrada em evento — domínio próprio no backend
// (event-invitations), não reaproveita o sistema genérico de requests/*.
export const EVENT_INVITATION_ENDPOINTS = {
  CREATE_ENTRY_REQUEST: (id: string) => `events/${id}/invitations/entry-request`,
  CREATE_ENTRY_INVITE: (id: string) => `events/${id}/invitations/entry-invite`,
  LIST: (id: string) => `events/${id}/invitations`,
  ACCEPT: (id: string, invitationId: string) =>
    `events/${id}/invitations/${invitationId}/accept`,
  REJECT: (id: string, invitationId: string) =>
    `events/${id}/invitations/${invitationId}/reject`,
  CANCEL: (id: string, invitationId: string) =>
    `events/${id}/invitations/${invitationId}`,
  RESEND: (id: string, invitationId: string) =>
    `events/${id}/invitations/${invitationId}/resend`,
};

// Disciplinas do evento — /events/:eventId/disciplines
export const DISCIPLINE_ENDPOINTS = {
  LIST: (eventId: string) => `events/${eventId}/disciplines`,
  CREATE: (eventId: string) => `events/${eventId}/disciplines`,
  CREATE_MANY: (eventId: string) => `events/${eventId}/disciplines/batch`,
  GET_BY_ID: (eventId: string, id: string) =>
    `events/${eventId}/disciplines/${id}`,
  UPDATE: (eventId: string, id: string) =>
    `events/${eventId}/disciplines/${id}`,
  DELETE: (eventId: string, id: string) =>
    `events/${eventId}/disciplines/${id}`, // ?hard=true suportado
  APPLY_TEMPLATE: (eventId: string) =>
    `events/${eventId}/disciplines/apply-template`, // POST { templateId }
  SAVE_AS_TEMPLATE: (eventId: string, id: string) =>
    `events/${eventId}/disciplines/${id}/save-as-template`, // POST
  // Desvincula a disciplina de N projetos numa única chamada (1 updateMany
  // no backend, $pull do disciplineId no array de cada projeto) — body
  // { projectIds?: string[] }, omitido/vazio = desvincula de todos os
  // projetos atualmente vinculados. Ainda não
  // implementado no servidor — hoje o frontend cai pro fallback de 1 PATCH
  // por projeto (ver useDisciplineDetailActions.ts).
  UNLINK_PROJECTS_BULK: (eventId: string, id: string) =>
    `events/${eventId}/disciplines/${id}/projects/unlink`, // POST
};

// Forms de evento — /events/:eventId/forms
export const FORM_ENDPOINTS = {
  LIST: (eventId: string) => `events/${eventId}/forms`,
  CREATE: (eventId: string) => `events/${eventId}/forms`,
  GET_BY_ID: (eventId: string, id: string) => `events/${eventId}/forms/${id}`,
  // GET — URL assinada de reprodução de um vídeo (definitivo) do form; `videoFile` = "<uuid>.mp4|mov"
  VIDEO_URL: (eventId: string, id: string, videoFile: string) => `events/${eventId}/forms/${id}/videos/${videoFile}/url`,
  UPDATE: (eventId: string, id: string) => `events/${eventId}/forms/${id}`,
  // Revisão do form PUBLICADO: GET rascunho · POST abrir · PATCH rascunho · DELETE descartar.
  // `eventId` null = form da biblioteca (`forms/:id/revision`, sem pausa).
  REVISION: (eventId: string | null, id: string) => `${eventId ? `events/${eventId}/` : ""}forms/${id}/revision`,
  REVISION_DIFF: (eventId: string | null, id: string) => `${eventId ? `events/${eventId}/` : ""}forms/${id}/revision/diff`, // GET
  REVISION_PAUSE_PREVIEW: (eventId: string, id: string) => `events/${eventId}/forms/${id}/revision/pause-preview`, // GET (só evento)
  REVISION_PUBLISH: (eventId: string | null, id: string) => `${eventId ? `events/${eventId}/` : ""}forms/${id}/revision/publish`, // POST
  DELETE: (eventId: string, id: string) => `events/${eventId}/forms/${id}`,
  DUPLICATE: (eventId: string, id: string) =>
    `events/${eventId}/forms/${id}/duplicate`, // POST
  APPLY_TEMPLATE: (eventId: string) =>
    `events/${eventId}/forms/apply-template`, // POST { templateId }
  PUBLISH: (eventId: string, id: string) =>
    `events/${eventId}/forms/${id}/publish`, // POST
  PUBLISH_MANY: (eventId: string) => `events/${eventId}/forms/publish`, // POST { ids }
  UNPUBLISH: (eventId: string, id: string) =>
    `events/${eventId}/forms/${id}/unpublish`, // POST
  ARCHIVE: (eventId: string, id: string) =>
    `events/${eventId}/forms/${id}/archive`, // POST
  RESTORE_MANY: (eventId: string) => `events/${eventId}/forms/restore`, // POST { ids } — desarquivar em lote
  RESTORE: (eventId: string, id: string) =>
    `events/${eventId}/forms/${id}/restore`, // POST — sempre volta pra "draft"
  CREATE_FROM_OWN: (eventId: string) =>
    `events/${eventId}/forms/from-own`, // POST { sourceFormId } — anexa form individual do usuário a este evento
  // Histórico de versões restauráveis pra forms `type:"event"` — rota própria
  // no backend (`formVersion.event.routes.ts`), com `requireEventPermission`.
  // Sem RESTORE aqui: `event` restaura via Yjs, client-side (ver MY_FORM_ENDPOINTS.RESTORE_VERSION).
  LIST_VERSIONS: (eventId: string, id: string) => `events/${eventId}/forms/${id}/versions`, // GET, paginado
  CREATE_VERSION: (eventId: string, id: string) => `events/${eventId}/forms/${id}/versions`, // POST
  GET_VERSION: (eventId: string, id: string, versionId: string) =>
    `events/${eventId}/forms/${id}/versions/${versionId}`, // GET
  DELETE_VERSION: (eventId: string, id: string, versionId: string) =>
    `events/${eventId}/forms/${id}/versions/${versionId}`, // DELETE
  CLEAR_VERSIONS: (eventId: string, id: string) => `events/${eventId}/forms/${id}/versions`, // DELETE — apaga todas
};

// Lixeira de formulários — mesmo conjunto de rotas para a biblioteca (`forms/bin`, só forms individuais do
// usuário) e para o evento (`events/:eventId/forms/bin`, exige gerenciar recursos).
const formBinRoot = (eventId?: string | null) => (eventId ? `events/${eventId}/forms/bin` : "forms/bin");
export const FORM_BIN_ENDPOINTS = {
  LIST: formBinRoot, // GET ?search=&sort=&page=&limit= (meta.stats)
  EMPTY: formBinRoot, // DELETE — esvaziar
  RESTORE: (eventId: string | null, id: string) => `${formBinRoot(eventId)}/${id}/restore`, // PATCH
  RESTORE_MANY: (eventId: string | null) => `${formBinRoot(eventId)}/batch/restore`, // PATCH { ids }
  RESTORE_ALL: (eventId: string | null) => `${formBinRoot(eventId)}/restore-all`, // PATCH
  PERMANENT_DELETE: (eventId: string | null, id: string) => `${formBinRoot(eventId)}/${id}`, // DELETE
  PERMANENT_DELETE_MANY: (eventId: string | null) => `${formBinRoot(eventId)}/batch`, // DELETE { ids }
};

// Forms individuais/globais — /forms/.... Distinto de
// FORM_ENDPOINTS (sempre aninhado sob events/:eventId/forms) — aqui é o
// domínio top-level de forms avulsos (type:"single") e agregações
// cross-evento consumidas por Meus Formulários/Form Builder overview.
export const MY_FORM_ENDPOINTS = {
  VIDEO_URL: (id: string, videoFile: string) => `forms/${id}/videos/${videoFile}/url`, // GET — idem, form single
  GET_MY_FORMS: "forms/me", // GET ?scope=all|individual|project&page=&limit=&search=&status=&sort=&visibility=&editedByMe= (editedByMe: só relevante com scope=project)
  GET_RECENT_FORMS: "forms/recent", // GET — global, não user-scoped, backend limita a N registros
  IMPORTABLE_RECENT: "forms/importable-recent", // GET ?page=&limit=&search= — próprios + de eventos que o usuário participa, para o painel de importar questões (aba Recentes)
  IMPORTABLE_EVENTS: "forms/importable-events", // GET ?page=&limit=&search= — eventos do usuário paginados, cada um com preview (top N) de forms + formsCount total, para o painel de importar questões (aba Eventos)
  IMPORT_ITEMS: "forms/import-items", // GET ?ids=a,b,c — só {id,title,type,sections} dos forms (sem settings/theme/etc), para a sidebar de Importar Questões
  GET_FORMS_OVERVIEW: "forms/overview", // GET — painel da FormsOverviewPage ("Meus Formulários"): KPIs, barra de status e atenção; escopado ao usuário autenticado, independente de aba selecionada
  GET_BUILDER_STATS: "forms/builder-stats", // GET — banner do Form Builder overview; buildingNowCount vem de presença de socket (form:join/form:leave)
  GET_FORMS_PRESENCE: "forms/presence", // GET ?ids=a,b — { [formId]: actors[] } (quem está editando agora)
  GET_FORMS_EDITING_NOW: "forms/presence/editing-now", // GET — forms que o usuário editou com outras pessoas editando agora
  CREATE: "forms", // POST — cria type:"single"
  USE_TEMPLATE: (templateId: string) => `forms/from-template/${templateId}`, // POST { title? } — já existe no backend (form.routes.ts)
  GET_BY_ID: (id: string) => `forms/${id}`,
  UPDATE: (id: string) => `forms/${id}`,
  DELETE: (id: string) => `forms/${id}`,
  PUBLISH: (id: string) => `forms/${id}/publish`, // POST
  UNPUBLISH: (id: string) => `forms/${id}/unpublish`, // POST
  ARCHIVE: (id: string) => `forms/${id}/archive`, // POST
  RESTORE: (id: string) => `forms/${id}/restore`, // POST
  RESTORE_MANY: "forms/restore", // POST { ids } — desarquivar em lote só forms individuais
  DUPLICATE: (id: string) => `forms/${id}/duplicate`, // POST — duplicar form próprio
  DUPLICATE_FROM: (id: string) => `forms/${id}/duplicate-into-mine`, // POST — duplicar form visível de outro dono pra biblioteca própria
  SAVE_AS_TEMPLATE: (id: string) => `forms/${id}/save-as-template`, // POST — já confirmado existente, reaproveitado aqui
  ATTACH_TO_EVENTS: (id: string) => `forms/${id}/attach-to-events`, // POST { eventIds } — vínculo em lote a evento(s)
  // Link de visualização somente-leitura (só `type:"single"`).
  CREATE_VIEW_LINK: (id: string) => `forms/${id}/view-link`, // POST — get-or-create
  REGENERATE_VIEW_LINK: (id: string) => `forms/${id}/view-link/regenerate`, // POST
  REVOKE_VIEW_LINK: (id: string) => `forms/${id}/view-link`, // DELETE
  GET_BY_VIEW_TOKEN: (viewToken: string) => `forms/view/${viewToken}`, // GET — autenticado
  // Histórico de versões restauráveis pra forms `type:"single"`. Forms
  // `type:"event"` usam FORM_ENDPOINTS.*_VERSION acima (rota própria, com
  // permissão de evento).
  LIST_VERSIONS: (id: string) => `forms/${id}/versions`, // GET, paginado
  CREATE_VERSION: (id: string) => `forms/${id}/versions`, // POST
  GET_VERSION: (id: string, versionId: string) => `forms/${id}/versions/${versionId}`, // GET
  RESTORE_VERSION: (id: string, versionId: string) =>
    `forms/${id}/versions/${versionId}/restore`, // POST — só type:"single" (event restaura via Yjs, client-side)
  DELETE_VERSION: (id: string, versionId: string) => `forms/${id}/versions/${versionId}`, // DELETE
  CLEAR_VERSIONS: (id: string) => `forms/${id}/versions`, // DELETE — apaga todas
};

// Integração com Google Forms (importação). Único endpoint: detalhe de 1 form já
// escolhido no Google Picker client-side (sem endpoint de listagem — o
// Picker resolve a descoberta inteiramente no cliente, escopo drive.file).
export const GOOGLE_FORMS_ENDPOINTS = {
  GET_BY_ID: (formId: string) => `integrations/google-forms/${formId}`, // GET — header X-Google-Access-Token
  // Importação em lote como rascunhos — POST body {formIds: string[]} (ids do
  // Google, máx. 10), header X-Google-Access-Token (leitura, drive.file).
  IMPORT: "integrations/google-forms/import",
  // Exportação (Parte C) — POST body {formIds: string[]}, header
  // X-Google-Access-Token com escopo de escrita (forms.body).
  EXPORT: "integrations/google-forms/export",
  // Mesmo contrato de EXPORT, pra Form_Template — POST body {templateIds: string[]}.
  EXPORT_TEMPLATES: "integrations/google-forms/export-templates",
};

// Projetos do evento — /events/:eventId/projects
export const PROJECT_ENDPOINTS = {
  LIST: (eventId: string) => `events/${eventId}/projects`,
  CREATE: (eventId: string) => `events/${eventId}/projects`,
  IMPORT: (eventId: string) => `events/${eventId}/projects/batch`, // POST { items } — importação CSV
  GET_BY_ID: (eventId: string, id: string) => `events/${eventId}/projects/${id}`,
  UPDATE: (eventId: string, id: string) => `events/${eventId}/projects/${id}`,
  DELETE: (eventId: string, id: string) => `events/${eventId}/projects/${id}`,
  PUBLISH: (eventId: string, id: string) => `events/${eventId}/projects/${id}/publish`, // POST
  PUBLISH_MANY: (eventId: string) => `events/${eventId}/projects/publish`, // POST { ids }
  UNPUBLISH: (eventId: string, id: string) => `events/${eventId}/projects/${id}/unpublish`, // POST
  UNPUBLISH_EMERGENCY: (eventId: string, id: string) =>
    `events/${eventId}/projects/${id}/unpublish/emergency-override`, // POST
  ARCHIVE: (eventId: string, id: string) => `events/${eventId}/projects/${id}/archive`, // PATCH
  UNARCHIVE: (eventId: string, id: string) => `events/${eventId}/projects/${id}/unarchive`, // PATCH
};

// Vínculo form×projeto — LIST/CREATE aninhados sob o projeto,
// UPDATE/DELETE por id direto sob o evento. Sem GET_BY_ID (gap conhecido,
// deriva do array já carregado via useListProjectFormAssignments).
export const FORM_ASSIGNMENT_ENDPOINTS = {
  LIST: (eventId: string, projectId: string) =>
    `events/${eventId}/projects/${projectId}/form-assignments`, // GET
  // Direção inversa (form -> projetos vinculados).
  LIST_BY_FORM: (eventId: string, formId: string) =>
    `events/${eventId}/forms/${formId}/form-assignments`, // GET
  // Listagem event-wide (não por projeto) — paginada, com search/projectId.
  // Alimenta a sidebar de designação de sessões, os banners de alerta e a
  // checagem de conflito de drag, além do card "Vínculos de formulário" e
  // da página /vinculos (EditProjectFormLinksPage).
  LIST_BY_EVENT: (eventId: string) => `events/${eventId}/form-assignments`, // GET
  // Detalhe denormalizado de 1 vínculo — alimenta a página dedicada
  // /projetos/vinculos/:id (mesmo shape de LIST_BY_EVENT, 1 item só).
  GET_BY_ID: (eventId: string, id: string) => `events/${eventId}/form-assignments/${id}`, // GET
  CREATE: (eventId: string, projectId: string) =>
    `events/${eventId}/projects/${projectId}/form-assignments`, // POST
  UPDATE: (eventId: string, id: string) => `events/${eventId}/form-assignments/${id}`, // PATCH
  DELETE: (eventId: string, id: string) => `events/${eventId}/form-assignments/${id}`, // DELETE
  // Remove N vínculos numa única chamada (1 deleteMany no backend) — body
  // { assignmentIds: string[] }.
  BULK_DELETE: (eventId: string) => `events/${eventId}/form-assignments/batch`, // DELETE
  BULK_ACCESS_MODE: (eventId: string) => `events/${eventId}/form-assignments/batch/access-mode`, // PATCH { assignmentIds, accessMode }
  // Cria N vínculos numa única chamada — body { items: CreateFormAssignmentsBulkItemDto[] }.
  // Usado pelo floating panel "Adicionar Vinculação" da página /vinculos.
  BULK_CREATE: (eventId: string) => `events/${eventId}/form-assignments/batch`, // POST
};

// Sessões do evento. Nenhuma rota
// existe no backend ainda — checklist completo no documento. EventSession
// nunca é criada/deletada diretamente pelo frontend (nasce/regenera como
// efeito colateral de salvar EventPeriod), exceto DELETE para órfãs.
export const EVENT_SESSION_ENDPOINTS = {
  LIST: (eventId: string) => `events/${eventId}/sessions`, // GET, paginado 20/página
  GET_BY_ID: (eventId: string, id: string) => `events/${eventId}/sessions/${id}`, // GET
  UPDATE: (eventId: string, id: string) => `events/${eventId}/sessions/${id}`, // PATCH
  ASSIGN: (eventId: string, id: string) => `events/${eventId}/sessions/${id}/assign`, // POST
  UNASSIGN: (eventId: string, id: string, formAssignmentId: string) =>
    `events/${eventId}/sessions/${id}/assignments/${formAssignmentId}`, // DELETE
  DELETE: (eventId: string, id: string) => `events/${eventId}/sessions/${id}`, // DELETE, só órfãs (?discardAssignments=true p/ desvincular itens)
  PASTE: (eventId: string, id: string) => `events/${eventId}/sessions/${id}/paste`, // POST, :id = destino
  LIST_BY_PROJECT: (eventId: string, projectId: string) =>
    `events/${eventId}/projects/${projectId}/sessions`, // GET
  GET_BY_FORM_ASSIGNMENT: (eventId: string, formAssignmentId: string) =>
    `events/${eventId}/form-assignments/${formAssignmentId}/session`, // GET
};

// Tarefas manuais — /tasks.
// scope:"personal"|"event"|"project" decide o resto do body de POST/PATCH —
// ver TASK_ENDPOINTS consumers em src/features/tasks/services/.
export const TASK_ENDPOINTS = {
  LIST_MINE: "tasks/mine", // GET ?page=&limit=&status=&priority=&overdue=&sort=
  LIST_ASSIGNED: "tasks/assigned", // GET ?page=&limit=&status=
  LIST_EVENTS: "tasks/events", // GET ?page=&limit=&status=&priority=&overdue=&sort=&eventId= (repetível ou CSV)
  LIST_EVENTS_PENDING: "tasks/events-pending", // GET — rollup por evento
  OVERVIEW_SUMMARY: "tasks/overview-summary", // GET
  URGENT: "tasks/urgent", // GET ?limit= (default 7)
  RECENT_ACTIVITY: "tasks/recent-activity", // GET ?limit= (default 10)
  CREATE: "tasks", // POST
  GET_BY_ID: (id: string) => `tasks/${id}`, // GET
  UPDATE: (id: string) => `tasks/${id}`, // PATCH — metadados
  UPDATE_STATUS: (id: string) => `tasks/${id}/status`, // PATCH { status }
  UPDATE_CHECKLIST_ITEM: (id: string, itemId: string) => `tasks/${id}/checklist/${itemId}`, // PATCH { done }
  DELETE: (id: string) => `tasks/${id}`, // DELETE — soft-delete no backend
};

// Feed de atividades — /activities, /events/:eventId/activities.
// GET_MINE mescla
// EventActivity+UserActivity+AppActivity (union Activity); EVENT_LIST é só
// EventActivity de 1 evento. MARK_SEEN/MARK_ALL_SEEN/TOGGLE_UNMARKED
// operam o watermark ActivityLastSeen (event+app); MARK_USER_READ é o único
// mecanismo de leitura de UserActivity (isRead próprio).
export const ACTIVITY_ENDPOINTS = {
  MINE: "activities/mine", // GET ?page&limit&scope&search&sort&unreadOnly&startDate&endDate
  MINE_STATS: "activities/mine/stats", // GET
  MARK_USER_READ: (id: string) => `activities/mine/${id}/read`, // PATCH { read? }
  EVENT_LIST: (eventId: string) => `events/${eventId}/activities`, // GET ?page&limit&scope&search&sort&unreadOnly&startDate&endDate
  EVENT_STATS: (eventId: string) => `events/${eventId}/activities/stats`, // GET
  RESOURCE_TIMELINE: (eventId: string) => `events/${eventId}/resource-activity`, // GET ?period=last7days|last30days|all
  LAST_SEEN: "activities/last-seen", // GET ?scope=global|event&eventId=
  MARK_SEEN: "activities/last-seen/mark-seen", // POST { scope, eventId?, activityId }
  MARK_READ: "activities/last-seen/mark-read", // PATCH { scope, eventId?, activityId } — marca só essa atividade, sem mexer no watermark
  MARK_ALL_SEEN: "activities/last-seen/mark-all-seen", // POST { scope, eventId? }
  TOGGLE_UNMARKED: "activities/last-seen/toggle-unmarked", // PATCH { scope, eventId?, activityId }
};

// Visão Geral de recursos do evento (forms/projetos/disciplinas
// unificados) — listagem paginada de verdade (server-side) + resumo
// (stats/composição/vínculos incompletos/em atenção). Avaliação/relatório
// ficam de fora por enquanto (fora de escopo).
export const RESOURCE_OVERVIEW_ENDPOINTS = {
  LIST: (eventId: string) => `events/${eventId}/resources`, // GET ?kind=all|project|discipline|form&search&status&sort=recent|nameAsc|nameDesc&page&limit (default limit=25)
  SUMMARY: (eventId: string) => `events/${eventId}/resources/overview`, // GET
};

export const EVALUATION_ENDPOINTS = {
  // GET — vínculos abertos que o usuário (canGrade) pode avaliar por conta própria, agrupados por projeto.
  OPEN_ASSIGNMENTS: (eventId: string) => `events/${eventId}/open-assignments`,
  // POST — cria a própria avaliação do vínculo aberto (idempotente: 201 nova / 200 já existente). Erros 403/409 com `code`.
  CLAIM_OPEN_ASSIGNMENT: (eventId: string, formAssignmentId: string) => `events/${eventId}/open-assignments/${formAssignmentId}/claim`,
  // PATCH { closed, formAssignmentIds? } — encerra/reabre vagas de vínculos abertos (canManageEvaluations). Sem ids age
  // só nos vínculos com ≥1 avaliação concluída; com ids encerra mesmo sem concluída (o front pede aceite).
  OPEN_ASSIGNMENTS_CLOSURE: (eventId: string) => `events/${eventId}/open-assignments/closure`,
  // GET ?eventId&status&statuses(lista, vence status)&page&limit(máx 100) — sempre escopado ao próprio
  // avaliador. Itens trazem nomes/extras já resolvidos (eventName, eventEndAt, projectImageUrl, evaluatorAvatarUrl,
  // answeredCount/questionsTotal) e NUNCA as respostas.
  LIST_MINE: "evaluations/mine",
  // GET — estado + conteúdo do topo de "Minhas Avaliações" (live/upcoming/done/empty), calculado ao vivo no servidor.
  LIST_MINE_SECTION: "evaluations/mine/section",
  // Visão geral agregada dos eventos do usuário (todos os avaliadores; quem não gerencia o evento só entra com as próprias).
  OVERVIEW_BANNER: "evaluations/overview/banner", // GET — eventos em andamento / recém-encerrados / prestes a começar
  OVERVIEW_STATS: "evaluations/overview/stats", // GET ?period=7d|30d|semester|all — KPIs
  OVERVIEW_CHART: "evaluations/overview/chart", // GET ?period — séries (atividade/por evento/notas) + insights
  // GET ?evaluatorId&projectId&formAssignmentId&status&page&limit(máx 100) — visão de
  // gestão do evento (exige canManageEvaluations). Mesmos itens da lista acima.
  LIST_BY_EVENT: (eventId: string) => `events/${eventId}/evaluations`,
  // GET — bundle da tela de avaliar (avaliação + formulário + evento + projeto + vínculo + sessão + equipe + `edit`).
  DETAIL: (id: string) => `evaluations/${id}/detail`,
  // PATCH { action: start|pause|reset } — cronômetro da avaliação de evento ("Tempo por avaliação").
  EVENT_TIMER: (eventId: string, id: string) => `events/${eventId}/evaluations/${id}/timer`,
  UPDATE: (id: string) => `evaluations/${id}`, // PATCH — autosave incremental { answers?, generalFeedback? }
  // Anexos das questões file_upload (só imagem JPG/PNG/WebP e PDF, até 10 MB): POST multipart { file, questionId } → anexo;
  // DELETE; GET .../url?inline=1 → { url (assinada, 60 s), name, mimeType, inline } — só imagem abre inline.
  // GET — URL assinada de reprodução de um vídeo do formulário desta avaliação (dono ou gestão do evento)
  FORM_VIDEO_URL: (id: string, videoFile: string) => `evaluations/${id}/form-videos/${videoFile}/url`,
  ATTACHMENTS: (id: string) => `evaluations/${id}/attachments`,
  ATTACHMENT: (id: string, attachmentId: string) => `evaluations/${id}/attachments/${attachmentId}`,
  ATTACHMENT_URL: (id: string, attachmentId: string) => `evaluations/${id}/attachments/${attachmentId}/url`,
  SUBMIT: (id: string) => `evaluations/${id}/submit`, // PATCH { answers, generalFeedback?, finalGrade? (só modo manual) }
  NO_SHOW: (id: string) => `evaluations/${id}/no-show`, // PATCH (gestão ou o próprio avaliador)
  NO_SHOW_UNDO: (id: string) => `evaluations/${id}/no-show/undo`, // PATCH (só o avaliador que marcou)
  // PATCH (gestão) — projeto inteiro: pendentes viram no_show + vagas abertas encerradas; 409 se já há resposta.
  PROJECT_NO_SHOW: (eventId: string, projectId: string) => `events/${eventId}/evaluations/projects/${projectId}/no-show`,
  LOCK: (id: string) => `evaluations/${id}/lock`, // PATCH (gestão)
  UNLOCK: (id: string) => `evaluations/${id}/unlock`, // PATCH (gestão) — reabre avaliação enviada/ausente
  DISCARD: (id: string) => `evaluations/${id}/discard`, // PATCH { reason? } (gestão)
  RESTORE_DISCARDED: (id: string) => `evaluations/${id}/restore-discarded`, // PATCH (gestão)
  PUBLIC_FEEDBACK: (id: string) => `evaluations/${id}/public-feedback`, // PATCH { hidden } (gestão) — comentário na página pública
  // Consolidação (gestão): nota consolidada de 1 vínculo, resultado de 1 projeto e notas do evento.
  CONSOLIDATED: (eventId: string, projectId: string, formAssignmentId: string) =>
    `events/${eventId}/projects/${projectId}/form-assignments/${formAssignmentId}/consolidated`,
  PROJECT_RESULT: (eventId: string, projectId: string) => `events/${eventId}/projects/${projectId}/result`,
  EVENT_RESULTS: (eventId: string) => `events/${eventId}/results`,
};

export const TEMPLATE_ENDPOINTS = {
  // Combina FormTemplate + TemplateDiscipline + ReportTemplate num único feed por lastUsedAt
  // (slider "Usados recentemente" da biblioteca) — GET ?limit= (default 25, teto 25)
  RECENT: "templates/recent",
};

export const TEMPLATE_DISCIPLINE_ENDPOINTS = {
  BASE: "templates/disciplines",
  LIST: "templates/disciplines", // GET ?page=&limit=&search=&templateType=&tags=&includeArchived=&includeDeleted=
  CREATE: "templates/disciplines", // POST
  GET_BY_ID: (id: string) => `templates/disciplines/${id}`, // GET
  UPDATE: (id: string) => `templates/disciplines/${id}`, // PATCH
  SET_VISIBILITY: (id: string) => `templates/disciplines/${id}/visibility`, // PATCH { visibility: "shared"|"global" }
  DUPLICATE: (id: string) => `templates/disciplines/${id}/duplicate`, // POST — sempre nasce personal de quem duplicou
  INCREMENT_USAGE: (id: string) =>
    `templates/disciplines/${id}/increment-usage`, // POST
  ARCHIVE: (id: string) => `templates/disciplines/${id}/archive`, // POST
  UNARCHIVE: (id: string) => `templates/disciplines/${id}/unarchive`, // POST
  DELETE: (id: string) => `templates/disciplines/${id}`, // DELETE (hard via ?hard=true)
  BULK_ARCHIVE: "templates/disciplines/bulk-archive", // POST { ids }
  BULK_DELETE: "templates/disciplines", // DELETE { ids } (hard via ?hard=true)
};

export const TEMPLATE_FORM_ENDPOINTS = {
  BASE: "templates/forms",
  LIST: "templates/forms", // GET ?page=&limit=&search=&tags=&sort=&ownership=&includeArchived=&includeDeleted=
  CREATE: "templates/forms", // POST
  GET_BY_ID: (id: string) => `templates/forms/${id}`, // GET
  UPDATE: (id: string) => `templates/forms/${id}`, // PATCH
  SET_VISIBILITY: (id: string) => `templates/forms/${id}/visibility`, // PATCH { visibility: "shared"|"global" }
  INCREMENT_USAGE: (id: string) => `templates/forms/${id}/increment-usage`, // POST
  IMPORT_ITEMS: "templates/forms/import-items", // GET ?ids=a,b — só {id,title,sections}, para a aba Templates do Importar Questões
  ARCHIVE: (id: string) => `templates/forms/${id}/archive`, // POST
  UNARCHIVE: (id: string) => `templates/forms/${id}/unarchive`, // POST
  DUPLICATE: (id: string) => `templates/forms/${id}/duplicate`, // POST
  DELETE: (id: string) => `templates/forms/${id}`, // DELETE (hard via ?hard=true)
  BULK_ARCHIVE: "templates/forms/bulk-archive", // POST { ids }
  BULK_DELETE: "templates/forms", // DELETE { ids } (hard via ?hard=true)
};

export const TEMPLATE_REPORT_ENDPOINTS = {
  BASE: "templates/reports",
  LIST: "templates/reports", // GET ?page=&limit=&search=&sort=&ownership=&reportType=&format=&tags=&includeArchived=
  CREATE: "templates/reports", // POST
  GET_BY_ID: (id: string) => `templates/reports/${id}`, // GET
  UPDATE: (id: string) => `templates/reports/${id}`, // PATCH
  SET_VISIBILITY: (id: string) => `templates/reports/${id}/visibility`, // PATCH { visibility: "shared"|"global" }
  ARCHIVE: (id: string) => `templates/reports/${id}/archive`, // POST
  UNARCHIVE: (id: string) => `templates/reports/${id}/unarchive`, // POST
  DUPLICATE: (id: string) => `templates/reports/${id}/duplicate`, // POST
  DELETE: (id: string) => `templates/reports/${id}`, // DELETE (hard via ?hard=true)
  BULK_ARCHIVE: "templates/reports/bulk-archive", // POST { ids }
  BULK_DELETE: "templates/reports", // DELETE { ids } (hard via ?hard=true)
};

export const REPORT_ENDPOINTS = {
  GENERATE: "reports/generate", // POST
  LIST: "reports", // GET (persistidos, paginado)
  COUNTS: "reports/counts", // GET (totais por tipo/formato/origem do mesmo escopo da lista)
  CATALOG: "reports/catalog", // GET (tipos e peças por contexto — evento × apresentação)
  STATUS: (reportId: string) => `reports/${reportId}/status`, // GET
  PREVIEW: (reportId: string) => `reports/${reportId}/preview`, // GET -> { content } (conteúdo que originou o arquivo; null em relatórios antigos)
  DOWNLOAD: (reportId: string) => `reports/${reportId}/download`, // GET -> signed URL
  DELETE: (reportId: string) => `reports/${reportId}`, // DELETE
  SHARE: (reportId: string) => `reports/${reportId}/share`, // POST (criar) · GET (listar, sem o token)
  REVOKE_SHARE: (reportId: string, shareId: string) => `reports/${reportId}/share/${shareId}`, // DELETE
  SCHEDULES: "reports/schedules", // GET, POST
  SCHEDULE: (scheduleId: string) => `reports/schedules/${scheduleId}`, // PATCH, DELETE
  // Público (sem auth) — resolve o token do magic link; `?format=json` devolve
  // `{ downloadUrl }` em vez do 302.
  PUBLIC_SHARE: (token: string) => `reports/public/${token}`, // GET
};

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
  // Configurações Globais do Form Builder
  GET_FORM_GLOBAL_SETTINGS: "settings/form-builder",
  UPDATE_FORM_GLOBAL_SETTINGS: "settings/form-builder",
  // Preferências de notificação (matriz categoria × canal + chave geral de push)
  GET_NOTIFICATION_PREFERENCES: "settings/notifications",
  UPDATE_NOTIFICATION_PREFERENCES: "settings/notifications",
};

export const STORAGE_ENDPOINTS = {
  // POST /storage/upload — upload de qualquer imagem para temp/
  UPLOAD_IMAGE: "storage/upload",
  // DELETE /storage/image?imageId= — remove imagem pelo publicId
  DELETE_IMAGE: "storage/image",
  // Vídeo do formulário (admin/gerente): envio direto ao R2 por URL pré-assinada.
  VIDEO_INIT: "storage/video/init", // POST { mimeType, size } → { videoId, uploadUrl, headers, expiresIn }
  VIDEO_COMPLETE: "storage/video/complete", // POST { videoId } → { videoId, mimeType, size, durationSec, codecWarning } (reprova e apaga se inválido)
  VIDEO_PREVIEW_URL: "storage/video/preview-url", // GET ?videoId= — toca um vídeo recém-enviado (ainda em temp/)
};

// (removido o stub REPORT_FILE_ENDPOINTS — não existe upload de relatório
// pelo cliente: o worker gera e sobe pro R2 do lado do backend. Download já
// é REPORT_ENDPOINTS.DOWNLOAD, acima.)

// Área pública (sem login) — /api/public. A resposta varia com a sessão (eventos `internal` só p/ logado),
// mas a API pública NUNCA responde 401. `slug` vai codificado: vem da URL e pode trazer qualquer caractere.
export const PUBLIC_EVENT_ENDPOINTS = {
  LIST: "public/events", // GET ?page&limit&search&status&sort
  LANDING: "public/events/landing", // GET — hero + próximos + recentes numa chamada
  LIVE: "public/events/live", // GET — eventos em andamento + prévia de projetos (botão do header)
  OPTIONS: "public/events/options", // GET ?page&limit&search — combobox de /projetos/todos
  GET_BY_SLUG: (slug: string) => `public/events/${encodeURIComponent(slug)}`, // GET — detalhe + canonicalSlug + display
  DISCIPLINES: (slug: string) => `public/events/${encodeURIComponent(slug)}/disciplines`, // GET ?page&limit
  COLLABORATORS: (slug: string) => `public/events/${encodeURIComponent(slug)}/collaborators`, // GET ?page&limit — [] se o evento escondeu os membros
  PROJECTS: (slug: string) => `public/events/${encodeURIComponent(slug)}/projects`, // GET ?page&limit&search&sort
  AWARDS: (slug: string) => `public/events/${encodeURIComponent(slug)}/awards`, // GET — [] até os resultados serem publicados
};

export const PUBLIC_PROJECT_ENDPOINTS = {
  LIST: "public/projects", // GET ?page&limit&search&events(CSV de slugs)&sort
  AWARDS: "public/projects/awards", // GET — premiados por evento publicado nos últimos 90 dias
  GET_BY_SLUG: (slug: string) => `public/projects/${encodeURIComponent(slug)}`, // GET — detalhe + canonicalSlug
};

export const PRESENTATION_ENDPOINTS = {
  CREATE: "presentations", // POST
  MY: "presentations/me", // GET ?search&status&page&limit
  MY_HOME: "presentations/me/home", // GET — seção do Home (ao vivo, ações, próxima, recentes, último resultado)
  FORM_USAGE: (formId: string) => `presentations/form-usage/${formId}`, // GET — apresentações que usam cópias do form
  DETAIL: (id: string) => `presentations/${id}`, // GET | PATCH | DELETE
  START: (id: string) => `presentations/${id}/start`, // PATCH
  FINISH: (id: string) => `presentations/${id}/finish`, // PATCH
  CANCEL: (id: string) => `presentations/${id}/cancel`, // PATCH — volta p/ rascunho e apaga as avaliações
  TURN: (id: string) => `presentations/${id}/turn`, // PATCH { action: "release", projectId } | { action: "end" }
  PARTICIPANTS: (id: string) => `presentations/${id}/participants`, // POST { userIds }
  EVALUATIONS: (id: string) => `presentations/${id}/evaluations`, // GET (gestão: todas; participante: as próprias) | ?scope=mine&filter&page&limit
  EVALUATIONS_PROGRESS: (id: string) => `presentations/${id}/evaluations/progress`, // GET ?sort=order|least&page&limit (gestão, por projeto)
  RESULTS: (id: string) => `presentations/${id}/results`, // GET (gestão: parcial ao vivo; participante: depois de encerrada)
  RESULTS_EXPORT: (id: string) => `presentations/${id}/results/export`, // GET -> .xlsx (só gestão)
  PARTICIPANT: (id: string, userId: string) => `presentations/${id}/participants/${userId}`, // DELETE
  PROJECTS: (id: string) => `presentations/${id}/projects`, // GET | POST
  PROJECTS_IMPORT: (id: string) => `presentations/${id}/projects/batch`, // POST { items } — importação CSV
  PROJECT: (id: string, projectId: string) => `presentations/${id}/projects/${projectId}`, // PATCH | DELETE
  EVALUATION_TIMER: (id: string, evaluationId: string) => `presentations/${id}/evaluations/${evaluationId}/timer`, // PATCH { action: "start" | "pause" | "reset" }
  PROJECT_FORMS: (id: string, projectId: string) => `presentations/${id}/projects/${projectId}/forms`, // POST { formId } (copia o form da biblioteca)
  PROJECT_FORM: (id: string, projectId: string, formId: string) =>
    `presentations/${id}/projects/${projectId}/forms/${formId}`, // DELETE
  DISCIPLINES_BATCH: (id: string) => `presentations/${id}/disciplines/batch`, // POST { items } (mesmo DTO do evento)
  DISCIPLINE: (id: string, disciplineId: string) => `presentations/${id}/disciplines/${disciplineId}`, // PATCH | DELETE
  PROJECT_FORM_EVALUATORS: (id: string, projectId: string, formId: string) =>
    `presentations/${id}/projects/${projectId}/forms/${formId}/evaluators`, // PUT { evaluatorIds } (vazio = aberto)
  PROJECT_FORM_CLAIM: (id: string, projectId: string, formId: string) =>
    `presentations/${id}/projects/${projectId}/forms/${formId}/claim`, // POST — pega um vínculo aberto
  EVALUATION_CLAIM: (id: string, evaluationId: string) => `presentations/${id}/evaluations/${evaluationId}/claim`, // DELETE — desiste da vaga
  EVALUATIONS_OPEN: (id: string) => `presentations/${id}/evaluations/open`, // GET ?page&limit — vínculos abertos
  FORMS_LINK: (id: string) => `presentations/${id}/forms/link`, // POST { formId, projectIds? } — vincula a vários projetos (ausente = todos)
  FORMS_SYNC: (id: string) => `presentations/${id}/forms/sync`, // POST { formIds? } — atualiza cópias desatualizadas (rascunho)
  DISCIPLINE_PROJECTS: (id: string, disciplineId: string) => `presentations/${id}/disciplines/${disciplineId}/projects`, // PUT { projectIds }
};

// Premiação: dono = evento (`events/:id/awards`) ou apresentação (`presentations/:id/awards`).
// GET lista (gestão: tudo + candidatos; demais: só depois de divulgar) · POST cria · PATCH order · PATCH/DELETE item.
export const AWARD_ENDPOINTS = {
  LIST: (ownerType: "event" | "presentation", ownerId: string) =>
    `${ownerType === "event" ? "events" : "presentations"}/${ownerId}/awards`,
  ORDER: (ownerType: "event" | "presentation", ownerId: string) =>
    `${ownerType === "event" ? "events" : "presentations"}/${ownerId}/awards/order`,
  ITEM: (ownerType: "event" | "presentation", ownerId: string, awardId: string) =>
    `${ownerType === "event" ? "events" : "presentations"}/${ownerId}/awards/${awardId}`,
  // Só apresentação: o evento divulga a premiação junto com os resultados.
  PUBLISH: (presentationId: string) => `presentations/${presentationId}/awards/publish`, // POST
  UNPUBLISH: (presentationId: string) => `presentations/${presentationId}/awards/unpublish`, // POST
};

export const PUBLIC_SEARCH_ENDPOINTS = {
  SEARCH: "public/search", // GET ?q&limit — eventos e projetos públicos (q >= 2 caracteres)
};

export const PUBLIC_CONTACT_ENDPOINTS = {
  SEND: "public/contact", // POST { name, email, category, subject, message } — Ajuda → Contato (5/IP/hora)
};

// Home do app — tudo pessoal (recorte do usuário logado).
export const HOME_ENDPOINTS = {
  SUMMARY: "home/summary", // GET — eventos em andamento + números dos cards
  // Gestão (somando os eventos com canManageEvaluations):
  INSIGHT_EVENTS: "home/insights/events", // GET — opções do comparativo de médias
  RECENTLY_EDITED: "home/insights/recently-edited", // GET
  ACTIVE_EVALUATIONS: "home/insights/active-evaluations", // GET — { mode: active|recent, items }
  EVENT_AVERAGES: "home/insights/averages", // GET ?eventIds=a,b (até 8)
  OVERVIEW: "home/insights/overview", // GET — distribuição, status, ranking de avaliadores
  SUBMISSIONS: "home/insights/submissions", // GET ?period=
};

export const SEARCH_ENDPOINTS = {
  SEARCH: "search", // GET ?q&types&limit — busca global do logado (eventos, projetos, formulários, relatórios; q >= 2)
};

// Convites de avaliador externo — gestão (evento: canManageEvaluations; apresentação: quem gerencia).
export type ExternalInviteScope = { kind: "event"; eventId: string } | { kind: "presentation"; presentationId: string };
const externalInvitesBase = (scope: ExternalInviteScope) =>
  scope.kind === "event" ? `events/${scope.eventId}/external-invites` : `presentations/${scope.presentationId}/external-invites`;
export const EXTERNAL_INVITE_ENDPOINTS = {
  LIST: externalInvitesBase, // GET · POST (convidar)
  TARGETS: (scope: ExternalInviteScope) => `${externalInvitesBase(scope)}/targets`, // GET — projetos × formulários convidáveis
  REVOKE: (scope: ExternalInviteScope, inviteId: string) => `${externalInvitesBase(scope)}/${inviteId}/revoke`, // PATCH
  REGENERATE: (scope: ExternalInviteScope, inviteId: string) => `${externalInvitesBase(scope)}/${inviteId}/regenerate`, // POST
};

// Avaliador externo (magic link) — público, o token é a credencial. Ver backend routes/public/evaluation.public.routes.ts.
const externalTarget = (token: string, projectId: string, formId: string) =>
  `public/evaluations/${encodeURIComponent(token)}/targets/${projectId}/${formId}`;
export const PUBLIC_EVALUATION_ENDPOINTS = {
  OVERVIEW: (token: string) => `public/evaluations/${encodeURIComponent(token)}`, // GET — quem, onde e a lista de alvos
  TARGET: externalTarget, // GET (form + rascunho) · PATCH (autosave)
  SUBMIT: (token: string, projectId: string, formId: string) => `${externalTarget(token, projectId, formId)}/submit`, // PATCH
  FORM_VIDEO_URL: (token: string, projectId: string, formId: string, videoFile: string) =>
    `${externalTarget(token, projectId, formId)}/form-videos/${encodeURIComponent(videoFile)}/url`, // GET
};
