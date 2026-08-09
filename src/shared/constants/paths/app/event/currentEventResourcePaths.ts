import AppPaths from "../appPaths";
import { EventPaths } from "./eventPaths";
import { CurrentEventEditPaths } from "./currentEventEditPaths";

export const CurrentEventResourceSubPaths = {
  OVERVIEW: "visao-geral",
  PROJECTS: "projetos",
  DISCIPLINES: "disciplinas",
  FORMS: "forms",
  EVALUATIONS: "avaliacoes",
  REPORTS: "relatorios",
} as const;

type ResourceKey = keyof typeof CurrentEventResourceSubPaths;

// Caminhos relativos para uso nas rotas
export const ResourcePaths = {
  ...CurrentEventResourceSubPaths,
} as const;

// Função para gerar caminhos completos para navegação
// Precisa receber o slug do evento
export const getCompleteResourcePath = (
  slug: string,
  resource: ResourceKey,
): string => {
  const EDIT_ROUTE = CurrentEventEditPaths.EDIT_ROUTE;
  const RESOURCES = CurrentEventEditPaths.RESOURCES;
  const resourcePath = CurrentEventResourceSubPaths[resource];

  return `/${AppPaths.ROOT}/${EventPaths.ROOT}/${EDIT_ROUTE}/${slug}/${RESOURCES}/${resourcePath}`;
};

// Caminhos relativos à rota de recursos (para usar no NavBar/TabBar com navigate relativo)
export const RelativeResourcePaths: Record<ResourceKey, string> = {
  OVERVIEW: CurrentEventResourceSubPaths.OVERVIEW,
  PROJECTS: CurrentEventResourceSubPaths.PROJECTS,
  DISCIPLINES: CurrentEventResourceSubPaths.DISCIPLINES,
  FORMS: CurrentEventResourceSubPaths.FORMS,
  EVALUATIONS: CurrentEventResourceSubPaths.EVALUATIONS,
  REPORTS: CurrentEventResourceSubPaths.REPORTS,
} as const;

// Templates com ":slug" — mesmo padrão de CompleteCurrentEventEditPaths,
// consumidos pelo useTabRouteNavigation (que substitui ":slug" pelo param da rota).
export const CompleteCurrentEventResourcePaths: Record<ResourceKey, string> = {
  OVERVIEW: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.OVERVIEW}`,
  PROJECTS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.PROJECTS}`,
  DISCIPLINES: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.DISCIPLINES}`,
  FORMS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.FORMS}`,
  EVALUATIONS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.EVALUATIONS}`,
  REPORTS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:slug/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.REPORTS}`,
};
