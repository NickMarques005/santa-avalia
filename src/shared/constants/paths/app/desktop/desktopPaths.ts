import AppPaths, { BASE_APP_PATH } from "../appPaths";

export const DesktopPaths = {
  ROOT: AppPaths.DESKTOP,

  // WORKSPACE
  WORKSPACE_MY_EVENTS: "workspace/meus-eventos",
  WORKSPACE_MY_EVALUATIONS: "workspace/minhas-avaliacoes",
  WORKSPACE_MY_FORMS: "workspace/meus-formularios",

  // BIBLIOTECA
  LIBRARY_TEMPLATES: "biblioteca/templates",
  LIBRARY_REPORTS: "biblioteca/relatorios",
  LIBRARY_FILES: "biblioteca/arquivos", // Central de Arquivos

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