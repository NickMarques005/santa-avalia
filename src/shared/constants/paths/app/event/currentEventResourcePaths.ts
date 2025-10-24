import AppPaths from "../appPaths";
import { EventPaths } from "./eventPaths";
import { CurrentEventEditPaths } from "./currentEventEditPaths";

export const CurrentEventResourceSubPaths = {
  PROJECTS: "projetos",
  DISCIPLINES: "disciplinas",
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
  resource: keyof typeof CurrentEventResourceSubPaths
): string => {
  const EDIT_ROUTE = CurrentEventEditPaths.EDIT_ROUTE;
  const RESOURCES = CurrentEventEditPaths.RESOURCES;
  const resourcePath = CurrentEventResourceSubPaths[resource];

  return `/${AppPaths.ROOT}/${EventPaths.ROOT}/${EDIT_ROUTE}/${slug}/${RESOURCES}/${resourcePath}`;
};

// Caminhos relativos à rota de recursos (para usar no VerticalNavBar com navigate relativo)
export const RelativeResourcePaths: Record<ResourceKey, string> = {
  PROJECTS: CurrentEventResourceSubPaths.PROJECTS,
  DISCIPLINES: CurrentEventResourceSubPaths.DISCIPLINES,
  EVALUATIONS: CurrentEventResourceSubPaths.EVALUATIONS,
  REPORTS: CurrentEventResourceSubPaths.REPORTS,
} as const;
