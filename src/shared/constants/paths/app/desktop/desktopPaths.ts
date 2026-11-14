import AppPaths, { BASE_APP_PATH } from "../appPaths";

export const DesktopPaths = {
  ROOT: AppPaths.DESKTOP,

  // WORKSPACE
  WORKSPACE_MY_EVENTS: "workspace/meus-eventos",
  WORKSPACE_MY_EVALUATIONS: "workspace/minhas-avaliacoes",
  // Lista + página de cada apresentação (abas geral/configuracoes) — sem rota global de apresentações.
  WORKSPACE_MY_PRESENTATIONS: "workspace/minhas-apresentacoes",
  // Rota antiga dos formulários (hoje na biblioteca) — só para redirecionar links salvos.
  WORKSPACE_MY_FORMS_LEGACY: "workspace/meus-formularios",

  // BIBLIOTECA
  LIBRARY_FORMS: "biblioteca/formularios",
  LIBRARY_TEMPLATES: "biblioteca/templates",
  LIBRARY_REPORTS: "biblioteca/relatorios",
  LIBRARY_REPORTS_CREATE: "biblioteca/relatorios/criar",

  // ATIVIDADES
  ACTIVITIES_MY_ACTIVITIES: "atividades/minhas-atividades",
  ACTIVITIES_TASKS: "atividades/tarefas",
} as const;

type DesktopPathsKey = keyof typeof DesktopPaths;

export const CompleteDesktopPaths: Record<DesktopPathsKey, string> = Object.fromEntries(
  Object.entries(DesktopPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${DesktopPaths.ROOT}`];
    return [key, `${BASE_APP_PATH}/${DesktopPaths.ROOT}/${value}`];
  })
) as Record<DesktopPathsKey, string>;