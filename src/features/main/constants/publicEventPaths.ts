import { buildSlug } from "@/shared/utils/string/slugHandler";

const ROOT = "eventos";

// Sub-rotas das tabs
export const PublicEventDetailSubPaths = {
  DETAILS:       "detalhes",
  DISCIPLINES:   "disciplinas",
  PROJECTS:      "projetos",
  COLLABORATORS: "colaboradores",
} as const;

type SubKey = keyof typeof PublicEventDetailSubPaths;
type SubValue = typeof PublicEventDetailSubPaths[SubKey];

// Segmentos de rota (usados no RouteObject)
export const PublicEventPaths = {
  ROOT,
  EXPLORE: "explorar",
  /** Segmento de rota do detalhe — :id para lookup, :slug para SEO */
  VIEW: ":id/:slug",
  ...PublicEventDetailSubPaths,
} as const;

// Paths completos (usados em Link/navigate)
export const CompletePublicEventPaths = {
  ROOT:          `/${ROOT}`,
  EXPLORE:       `/${ROOT}/explorar`,
} as const;

// Helpers de URL

/** Base de um evento: /eventos/:id/:slug */
const eventBase = (name: string, id: string) =>
  `/${ROOT}/${id}/${buildSlug(name)}`;

/**
 * URL raiz do detalhe de um evento — redireciona para /detalhes.
 * @example eventViewPath("Semana de TI", "a1b2c3d4")
 * → "/eventos/a1b2c3d4/semana-de-ti"
 */
export const eventViewPath = (name: string, id: string) =>
  eventBase(name, id);

/**
 * URL de uma sub-rota específica do detalhe.
 * @example eventSubPath("Semana de TI", "a1b2c3d4", "projetos")
 * → "/eventos/a1b2c3d4/semana-de-ti/projetos"
 */
export const eventSubPath = (name: string, id: string, sub: SubValue) =>
  `${eventBase(name, id)}/${sub}`;

/** Helpers nomeados por tab — preferir estes no código */
export const eventTabPath = {
  details:       (name: string, id: string) => eventSubPath(name, id, PublicEventDetailSubPaths.DETAILS),
  disciplines:   (name: string, id: string) => eventSubPath(name, id, PublicEventDetailSubPaths.DISCIPLINES),
  projects:      (name: string, id: string) => eventSubPath(name, id, PublicEventDetailSubPaths.PROJECTS),
  collaborators: (name: string, id: string) => eventSubPath(name, id, PublicEventDetailSubPaths.COLLABORATORS),
};

export const exploreEventsPath = (status?: string) =>
  status ? `${CompletePublicEventPaths.EXPLORE}?status=${status}` : CompletePublicEventPaths.EXPLORE;

export const allEventsPath = () => CompletePublicEventPaths.EXPLORE;

export default {
  PublicEventPaths,
  PublicEventDetailSubPaths,
  CompletePublicEventPaths,
  eventViewPath,
  eventSubPath,
  eventTabPath,
  exploreEventsPath,
  allEventsPath,
};