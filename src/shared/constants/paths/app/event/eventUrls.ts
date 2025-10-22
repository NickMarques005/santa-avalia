import { EventPaths } from "./eventPaths";

export const eventUrls = {
  // /eventos
  list: () => `/${EventPaths.ROOT}`,

  // /eventos/editar/:slug
  editRoot: (slug: string) =>
    `/${EventPaths.ROOT}/${EventPaths.EDIT_PREFIX}/${encodeURIComponent(slug)}`,

  // /eventos/editar/:slug/:section
  editSection: (slug: string, section?: string) =>
    section && section.trim() !== ""
      ? `/${EventPaths.ROOT}/${EventPaths.EDIT_PREFIX}/${encodeURIComponent(slug)}/${section}`
      : `/${EventPaths.ROOT}/${EventPaths.EDIT_PREFIX}/${encodeURIComponent(slug)}`,

  // /eventos/em-andamento/:slug
  liveRoot: (slug: string) =>
    `/${EventPaths.ROOT}/${EventPaths.LIVE_PREFIX}/${encodeURIComponent(slug)}`,

  // /eventos/em-andamento/:slug/:section
  liveSection: (slug: string, section?: string) =>
    section && section.trim() !== ""
      ? `/${EventPaths.ROOT}/${EventPaths.LIVE_PREFIX}/${encodeURIComponent(slug)}/${section}`
      : `/${EventPaths.ROOT}/${EventPaths.LIVE_PREFIX}/${encodeURIComponent(slug)}`,
};