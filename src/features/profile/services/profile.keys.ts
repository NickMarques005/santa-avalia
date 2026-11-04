import type { PublicViewer } from "@/shared/hooks/api/usePublicQueryScope";

// Prefixo `["profile"]` de TODAS as queries de perfil (invalidado ao mudar a privacidade em Configurações).
// `viewer` fecha cada key: o servidor responde diferente para anônimo, logado e dono.
const root = ["profile"] as const;

export const profileKeys = {
  all: root,
  detail: (username: string, viewer: PublicViewer) => [...root, username, "detail", viewer] as const,
  stats: (username: string, viewer: PublicViewer) => [...root, username, "stats", viewer] as const,
  events: (username: string, params: object, viewer: PublicViewer) =>
    [...root, username, "events", params, viewer] as const,
  disciplines: (username: string, viewer: PublicViewer) => [...root, username, "disciplines", viewer] as const,
  milestones: (username: string, viewer: PublicViewer) => [...root, username, "milestones", viewer] as const,
};
