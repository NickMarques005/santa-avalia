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
  EVENTS: `/${ROOT}/eventos/introducao`,
  EVENTS_HIERARCHY: `/${ROOT}/eventos/introducao/hierarquia`,
  EVENTS_COLLABORATORS: `/${ROOT}/eventos/introducao/colaboradores`,
  EVENTS_TASKS: `/${ROOT}/eventos/introducao/tarefas`,
  EVENTS_ACTIVITIES: `/${ROOT}/eventos/introducao/atividades`,
  EVENTS_CREATION: `/${ROOT}/eventos/criacao`,
  EVENTS_DISCIPLINES: `/${ROOT}/eventos/criacao/disciplinas-projetos`,
  EVENTS_FORMS: `/${ROOT}/eventos/criacao/formularios`,
  EVENTS_SCHEDULING: `/${ROOT}/eventos/agendamento`,
  EVENTS_EVALUATIONS: `/${ROOT}/eventos/avaliacoes-evento`,
  EVENTS_LIVE: `/${ROOT}/eventos/ao-vivo`,
  EVENTS_CLOSING: `/${ROOT}/eventos/encerramento`,
  EVENTS_AWARDS: `/${ROOT}/eventos/premiacao`,

  // Projetos
  PROJECTS: `/${ROOT}/projetos/introducao`,
  PROJECTS_SUBMISSION: `/${ROOT}/projetos/submissao`,
  PROJECTS_TEAM: `/${ROOT}/projetos/equipe`,
  PROJECTS_DISCIPLINES: `/${ROOT}/projetos/disciplinas`,
  PROJECTS_TRACKING: `/${ROOT}/projetos/acompanhamento`,

  // Form Builder
  FORM_BUILDER: `/${ROOT}/form-builder/introducao`,
  FORM_BUILDER_FIELDS: `/${ROOT}/form-builder/tipos-campo`,
  FORM_BUILDER_BUILDING: `/${ROOT}/form-builder/construindo`,
  FORM_BUILDER_SCORING: `/${ROOT}/form-builder/pontuacao`,
  FORM_BUILDER_THEME: `/${ROOT}/form-builder/tema`,
  FORM_BUILDER_PREVIEW: `/${ROOT}/form-builder/preview`,
  FORM_BUILDER_GOOGLE: `/${ROOT}/form-builder/google-forms`,
  FORM_BUILDER_GOOGLE_IMPORT: `/${ROOT}/form-builder/google-forms/importacao`,
  FORM_BUILDER_GOOGLE_EXPORT: `/${ROOT}/form-builder/google-forms/exportacao`,
  FORM_BUILDER_HISTORY: `/${ROOT}/form-builder/historico`,

  // Avaliações
  EVALUATIONS: `/${ROOT}/avaliacoes/introducao`,
  EVALUATIONS_HOW: `/${ROOT}/avaliacoes/como-avaliar`,
  EVALUATIONS_LINKS: `/${ROOT}/avaliacoes/vinculos`,
  EVALUATIONS_TRACKING: `/${ROOT}/avaliacoes/acompanhamento`,

  // Relatórios
  REPORTS: `/${ROOT}/relatorios/introducao`,
  REPORTS_PROJECTS: `/${ROOT}/relatorios/projetos`,
  REPORTS_EVALUATIONS: `/${ROOT}/relatorios/avaliacoes`,
  REPORTS_PERFORMANCE: `/${ROOT}/relatorios/desempenho`,
  REPORTS_EXPORT: `/${ROOT}/relatorios/exportacao`,
  REPORTS_CUSTOMIZATION: `/${ROOT}/relatorios/personalizacao`,
  REPORTS_TEMPLATES: `/${ROOT}/relatorios/templates`,

  // Perfis e Permissões
  ROLES: `/${ROOT}/perfis-permissoes/introducao`,
  ROLES_EVALUATOR: `/${ROOT}/perfis-permissoes/avaliador`,
  ROLES_MANAGER: `/${ROOT}/perfis-permissoes/gerente`,
  ROLES_ADMIN: `/${ROOT}/perfis-permissoes/administrador`,
  ROLES_EVENT_PERMISSIONS: `/${ROOT}/perfis-permissoes/permissoes-evento`,

  // Conta
  ACCOUNT_ACCESS: `/${ROOT}/conta/acesso`,
  SETTINGS: `/${ROOT}/conta/configuracoes`,
  PUBLIC_PROFILE: `/${ROOT}/conta/perfil-publico`,

  // Outros
  PUBLIC_AREA: `/${ROOT}/publico/introducao`,
  NOTIFICATIONS: `/${ROOT}/notificacoes`,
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
  roleEventPermissions: () => CompleteDocumentationPaths.ROLES_EVENT_PERMISSIONS,

  // Conta
  accountAccess: () => CompleteDocumentationPaths.ACCOUNT_ACCESS,
  settings: () => CompleteDocumentationPaths.SETTINGS,
  publicProfile: () => CompleteDocumentationPaths.PUBLIC_PROFILE,
};

export default {
  DocumentationPaths,
  CompleteDocumentationPaths,
  docPath,
  docHelpPath,
};
