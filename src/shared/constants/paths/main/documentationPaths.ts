const ROOT = "documentacao";

export const DocumentationPaths = {
  ROOT,
  WILDCARD: "*",
} as const;

export const CompleteDocumentationPaths = {
  ROOT: `/${ROOT}`,

  // Início
  OVERVIEW: `/${ROOT}/overview`,
  GETTING_STARTED: `/${ROOT}/primeiros-passos`,

  // Eventos
  EVENTS: `/${ROOT}/eventos`,
  EVENTS_HIERARCHY: `/${ROOT}/eventos/introducao/hierarquia`,
  EVENTS_COLLABORATORS: `/${ROOT}/eventos/introducao/colaboradores`,
  EVENTS_TASKS: `/${ROOT}/eventos/introducao/tarefas`,
  EVENTS_ACTIVITIES: `/${ROOT}/eventos/introducao/atividades`,
  EVENTS_CREATION: `/${ROOT}/eventos/criacao`,
  EVENTS_DISCIPLINES: `/${ROOT}/eventos/criacao/disciplinas-projetos`,
  EVENTS_FORMS: `/${ROOT}/eventos/criacao/formularios`,
  EVENTS_SCHEDULING: `/${ROOT}/eventos/agendamento`,
  EVENTS_EVALUATIONS: `/${ROOT}/eventos/avaliacoes-evento`,
  EVENTS_CLOSING: `/${ROOT}/eventos/encerramento`,

  // Projetos
  PROJECTS: `/${ROOT}/projetos`,
  PROJECTS_SUBMISSION: `/${ROOT}/projetos/submissao`,
  PROJECTS_TEAM: `/${ROOT}/projetos/equipe`,
  PROJECTS_DISCIPLINES: `/${ROOT}/projetos/disciplinas`,
  PROJECTS_TRACKING: `/${ROOT}/projetos/acompanhamento`,

  // Form Builder
  FORM_BUILDER: `/${ROOT}/form-builder`,
  FORM_BUILDER_FIELDS: `/${ROOT}/form-builder/tipos-campo`,
  FORM_BUILDER_BUILDING: `/${ROOT}/form-builder/construindo`,
  FORM_BUILDER_THEME: `/${ROOT}/form-builder/tema`,
  FORM_BUILDER_PREVIEW: `/${ROOT}/form-builder/preview`,
  FORM_BUILDER_GOOGLE: `/${ROOT}/form-builder/google-forms`,
  FORM_BUILDER_HISTORY: `/${ROOT}/form-builder/historico`,

  // Avaliações
  EVALUATIONS: `/${ROOT}/avaliacoes`,
  EVALUATIONS_HOW: `/${ROOT}/avaliacoes/como-avaliar`,
  EVALUATIONS_DELEGATION: `/${ROOT}/avaliacoes/delegacao`,
  EVALUATIONS_TRACKING: `/${ROOT}/avaliacoes/acompanhamento`,

  // Relatórios
  REPORTS: `/${ROOT}/relatorios`,
  REPORTS_PROJECTS: `/${ROOT}/relatorios/projetos`,
  REPORTS_EVALUATIONS: `/${ROOT}/relatorios/avaliacoes`,
  REPORTS_PERFORMANCE: `/${ROOT}/relatorios/desempenho`,
  REPORTS_EXPORT: `/${ROOT}/relatorios/exportacao`,
  REPORTS_CUSTOMIZATION: `/${ROOT}/relatorios/personalizacao`,

  // Perfis e Permissões
  ROLES: `/${ROOT}/perfis-permissoes`,
  ROLES_EVALUATOR: `/${ROOT}/perfis-permissoes/avaliador`,
  ROLES_MANAGER: `/${ROOT}/perfis-permissoes/gerente`,
  ROLES_ADMIN: `/${ROOT}/perfis-permissoes/administrador`,

  // Configurações
  SETTINGS: `/${ROOT}/configuracoes`,
  SETTINGS_ACCOUNT: `/${ROOT}/configuracoes/conta`,
  SETTINGS_INSTITUTION: `/${ROOT}/configuracoes/instituicao`,
  SETTINGS_PREFERENCES: `/${ROOT}/configuracoes/preferencias`,
  SETTINGS_NOTIFICATIONS: `/${ROOT}/configuracoes/notificacoes`,

  // Outros
  NOTIFICATIONS: `/${ROOT}/notificacoes`,
  FAQ: `/${ROOT}/faq`,
} as const;

export const docPath = (slug: string) => `/${ROOT}/${slug}`;

export const docHelpPath = {
  // Início
  overview: () => CompleteDocumentationPaths.OVERVIEW,
  gettingStarted: () => CompleteDocumentationPaths.GETTING_STARTED,

  // Eventos
  events: () => CompleteDocumentationPaths.EVENTS,
  eventCreation: () => CompleteDocumentationPaths.EVENTS_CREATION,
  eventForms: () => CompleteDocumentationPaths.EVENTS_FORMS,
  eventTasks: () => CompleteDocumentationPaths.EVENTS_TASKS,
  eventEvaluations: () => CompleteDocumentationPaths.EVENTS_EVALUATIONS,

  // Projetos
  projects: () => CompleteDocumentationPaths.PROJECTS,
  projectSubmission: () => CompleteDocumentationPaths.PROJECTS_SUBMISSION,

  // Form Builder
  formBuilder: () => CompleteDocumentationPaths.FORM_BUILDER,
  formBuilderFields: () => CompleteDocumentationPaths.FORM_BUILDER_FIELDS,
  formBuilderPreview: () => CompleteDocumentationPaths.FORM_BUILDER_PREVIEW,

  // Avaliações
  evaluations: () => CompleteDocumentationPaths.EVALUATIONS,
  evaluationHow: () => CompleteDocumentationPaths.EVALUATIONS_HOW,

  // Relatórios
  reports: () => CompleteDocumentationPaths.REPORTS,
  reportsExport: () => CompleteDocumentationPaths.REPORTS_EXPORT,

  // Perfis
  roles: () => CompleteDocumentationPaths.ROLES,
  roleEvaluator: () => CompleteDocumentationPaths.ROLES_EVALUATOR,
  roleManager: () => CompleteDocumentationPaths.ROLES_MANAGER,

  // Configurações
  settings: () => CompleteDocumentationPaths.SETTINGS,
  settingsAccount: () => CompleteDocumentationPaths.SETTINGS_ACCOUNT,
  settingsInstitution: () => CompleteDocumentationPaths.SETTINGS_INSTITUTION,
  settingsPreferences: () => CompleteDocumentationPaths.SETTINGS_PREFERENCES,
  settingsNotifications: () =>
    CompleteDocumentationPaths.SETTINGS_NOTIFICATIONS,
};

export default {
  DocumentationPaths,
  CompleteDocumentationPaths,
  docPath,
  docHelpPath,
};
