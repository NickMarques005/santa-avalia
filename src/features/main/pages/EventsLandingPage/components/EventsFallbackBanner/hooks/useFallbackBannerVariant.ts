import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRoleHasPermission } from "@/shared/hooks/role/useRoleHasPermission";
import type { FallbackBannerVariant } from "../types";

/** Variante do banner; `null` enquanto a sessão não resolveu (não dá para saber quem é). */
export function useFallbackBannerVariant(): FallbackBannerVariant | null {
  const { user, userInitialized } = useUser();
  const canCreateEvent = useRoleHasPermission("CREATE_EVENT");

  if (!userInitialized) return null;
  if (!user) return "visitor";
  return canCreateEvent ? "creator" : "member";
}
