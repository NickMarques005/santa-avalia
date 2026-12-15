import type { PublicViewer } from "@/shared/hooks/api/usePublicQueryScope";

// Prefixo `["public", "projects"]` de TODAS as queries públicas de projeto (inclui a aba "Projetos" do evento).
// `viewer` fecha cada key: a visibilidade do evento-pai varia com a sessão, ver `usePublicQueryScope`.
const root = ["public", "projects"] as const;

export const publicProjectKeys = {
  all: root,
  list: (params: object, viewer: PublicViewer) => [...root, "list", params, viewer] as const,
  ofEvent: (eventSlug: string, params: object, viewer: PublicViewer) =>
    [...root, "event", eventSlug, params, viewer] as const,
  awards: (viewer: PublicViewer) => [...root, "awards", viewer] as const,
  eventAwards: (eventSlug: string, viewer: PublicViewer) => [...root, "event", eventSlug, "awards", viewer] as const,
  detail: (slug: string, viewer: PublicViewer) => [...root, "detail", slug, viewer] as const,
};
