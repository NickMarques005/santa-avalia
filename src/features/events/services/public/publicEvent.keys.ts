import type { PublicViewer } from "@/shared/hooks/api/usePublicQueryScope";

// Prefixo `["public", "events"]` de TODAS as queries públicas de evento. `viewer` fecha cada key: a API
// pública responde diferente com sessão (eventos `internal`), ver `usePublicQueryScope`.
const root = ["public", "events"] as const;

export const publicEventKeys = {
  all: root,
  list: (params: object, viewer: PublicViewer) => [...root, "list", params, viewer] as const,
  landing: (viewer: PublicViewer) => [...root, "landing", viewer] as const,
  live: (viewer: PublicViewer) => [...root, "live", viewer] as const,
  options: (params: object, viewer: PublicViewer) => [...root, "options", params, viewer] as const,
  detail: (slug: string, viewer: PublicViewer) => [...root, "detail", slug, viewer] as const,
  disciplines: (slug: string, params: object, viewer: PublicViewer) =>
    [...root, "detail", slug, "disciplines", params, viewer] as const,
  collaborators: (slug: string, params: object, viewer: PublicViewer) =>
    [...root, "detail", slug, "collaborators", params, viewer] as const,
};
