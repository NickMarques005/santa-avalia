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
  /** Segmento de rota do detalhe — o `slug` do servidor (`{nome}-{hash8}`) é a identidade pública. */
  VIEW: ":slug",
  ...PublicEventDetailSubPaths,
} as const;

// Paths completos (usados em Link/navigate)
export const CompletePublicEventPaths = {
  ROOT:          `/${ROOT}`,
  EXPLORE:       `/${ROOT}/explorar`,
} as const;

// Helpers de URL

/** Base de um evento: /eventos/:slug */
const eventBase = (slug: string) => `/${ROOT}/${slug}`;

/**
 * URL raiz do detalhe de um evento — redireciona para /detalhes.
 * @example eventViewPath("semana-de-ti-a1b2c3d4")
 * → "/eventos/semana-de-ti-a1b2c3d4"
 */
export const eventViewPath = (slug: string) => eventBase(slug);

/**
 * URL de uma sub-rota específica do detalhe.
 * @example eventSubPath("semana-de-ti-a1b2c3d4", "projetos")
 * → "/eventos/semana-de-ti-a1b2c3d4/projetos"
 */
export const eventSubPath = (slug: string, sub: SubValue) => `${eventBase(slug)}/${sub}`;

/** Helpers nomeados por tab — preferir estes no código */
export const eventTabPath = {
  details:       (slug: string) => eventSubPath(slug, PublicEventDetailSubPaths.DETAILS),
  disciplines:   (slug: string) => eventSubPath(slug, PublicEventDetailSubPaths.DISCIPLINES),
  projects:      (slug: string) => eventSubPath(slug, PublicEventDetailSubPaths.PROJECTS),
  collaborators: (slug: string) => eventSubPath(slug, PublicEventDetailSubPaths.COLLABORATORS),
};

export const exploreEventsPath = (status?: string) =>
  status ? `${CompletePublicEventPaths.EXPLORE}?status=${status}` : CompletePublicEventPaths.EXPLORE;

export const allEventsPath = () => CompletePublicEventPaths.EXPLORE;

/** URL absoluta (com origin) da página pública do evento pelo slug do servidor — copiar/compartilhar. */
export const publicEventUrl = (slug: string) => `${window.location.origin}${eventViewPath(slug)}`;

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