import { useUser } from "@/app/contexts/global/user/UserContext";

export type PublicViewer = "auth" | "anon";

/**
 * Escopo das queries da área pública (`/api/public/**`).
 *
 * A API pública não pede login, mas a resposta varia com a sessão (logado também vê eventos `internal`;
 * `credentials: "include"` leva o cookie). Por isso:
 * - `viewer` entra na query key — o cache não mistura a visão anônima com a logada (o logout faz hard
 *   navigation e zera o cache, mas o login em SPA não);
 * - `ready` (`userInitialized`) vai no `enabled` — evita uma 1ª chamada com `viewer` errado enquanto a
 *   sessão global (`UserProvider.verifySessionUser`) ainda resolve.
 */
export const usePublicQueryScope = (): { viewer: PublicViewer; ready: boolean } => {
  const { user, userInitialized } = useUser();
  return { viewer: user ? "auth" : "anon", ready: userInitialized };
};
