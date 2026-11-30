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
// Precisa receber o id do evento
export const getCompleteResourcePath = (
  id: string,
  resource: ResourceKey,
): string => {
  const EDIT_ROUTE = CurrentEventEditPaths.EDIT_ROUTE;
  const RESOURCES = CurrentEventEditPaths.RESOURCES;
  const resourcePath = CurrentEventResourceSubPaths[resource];

  return `/${AppPaths.ROOT}/${EventPaths.ROOT}/${EDIT_ROUTE}/${id}/${RESOURCES}/${resourcePath}`;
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

// Templates com ":id" — mesmo padrão de CompleteCurrentEventEditPaths,
// consumidos pelo useTabRouteNavigation (que substitui ":id" pelo param da rota).
export const CompleteCurrentEventResourcePaths: Record<ResourceKey, string> = {
  OVERVIEW: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.OVERVIEW}`,
  PROJECTS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.PROJECTS}`,
  DISCIPLINES: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.DISCIPLINES}`,
  FORMS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.FORMS}`,
  EVALUATIONS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.EVALUATIONS}`,
  REPORTS: `/${AppPaths.ROOT}/${EventPaths.ROOT}/${CurrentEventEditPaths.EDIT_ROUTE}/:id/${CurrentEventEditPaths.RESOURCES}/${CurrentEventResourceSubPaths.REPORTS}`,
};

// Sub-rotas de detalhe (visualização de um recurso específico por :id) —
// registradas como rotas irmãs das listagens em EditResourcesRoutes.tsx
// (mesmo padrão de AdminManageUserPaths.REQUEST_DETAILS: "solicitacoes/:requestId").
export const CurrentEventResourceDetailSubPaths = {
  // Registrada antes de PROJECT_DETAIL em EditResourcesRoutes.tsx — mesmo
  // motivo do backend registrar DELETE/POST ".../batch" antes de ".../:id"
  // (senão "vinculos" seria capturado como :projectId).
  PROJECT_FORM_LINKS: `${CurrentEventResourceSubPaths.PROJECTS}/vinculos`,
  // Detalhe de 1 vínculo específico — nested sob PROJECT_FORM_LINKS, então
  // não conflita com PROJECT_DETAIL (":projectId" nunca vê "vinculos/:assignmentId").
  // Nome do param NÃO pode ser ":id" — colidiria com o :id do evento na rota
  // pai (CompleteCurrentEventResourcePaths), e o React Router deixaria o
  // match mais profundo (este) sobrescrever o :id do evento em useParams(),
  // fazendo qualquer leitura de eventId por :id nesta página (ou acima dela)
  // pegar o assignmentId por engano.
  PROJECT_FORM_LINK_DETAIL: `${CurrentEventResourceSubPaths.PROJECTS}/vinculos/:assignmentId`,
  PROJECT_DETAIL: `${CurrentEventResourceSubPaths.PROJECTS}/:projectId`,
  DISCIPLINE_DETAIL: `${CurrentEventResourceSubPaths.DISCIPLINES}/:disciplineId`,
  // Lixeira de formulários do evento — registrada antes de FORM_DETAIL (senão "lixeira" seria lido como :formId)
  FORM_BIN: `${CurrentEventResourceSubPaths.FORMS}/lixeira`,
  FORM_DETAIL: `${CurrentEventResourceSubPaths.FORMS}/:formId`,
} as const;

export const buildProjectDetailPath = (id: string, projectId: string): string =>
  `${getCompleteResourcePath(id, "PROJECTS")}/${projectId}`;

export const buildProjectFormLinksPath = (id: string): string =>
  `${getCompleteResourcePath(id, "PROJECTS")}/vinculos`;

export const buildProjectFormLinkDetailPath = (id: string, assignmentId: string): string =>
  `${getCompleteResourcePath(id, "PROJECTS")}/vinculos/${assignmentId}`;

export const buildDisciplineDetailPath = (id: string, disciplineId: string): string =>
  `${getCompleteResourcePath(id, "DISCIPLINES")}/${disciplineId}`;

export const buildFormDetailPath = (id: string, formId: string): string =>
  `${getCompleteResourcePath(id, "FORMS")}/${formId}`;

// ?minhas=1 em Recursos → Avaliações: lista só as avaliações do usuário (a página lê o param e mostra a pill).
export const ONLY_MINE_EVALUATIONS_PARAM = "minhas";

export const buildResourceEvaluationsPath = (id: string, onlyMine = false): string =>
  `${getCompleteResourcePath(id, "EVALUATIONS")}${onlyMine ? `?${ONLY_MINE_EVALUATIONS_PARAM}=1` : ""}`;

export const buildFormBinPath = (id: string): string =>
  `${getCompleteResourcePath(id, "FORMS")}/lixeira`;
