import { useUser } from "@/app/contexts/global/user/UserContext";
import { useUserRouteVerification } from "@/app/contexts/global/user/UserRouteVerificationContext";

/**
 * Retorna true apenas quando:
 * 1. O UserProvider terminou de buscar o usuário
 * 2. O AppAuthorizationShell terminou todos os steps de verificação
 */
export const useAppReady = (): boolean => {
  const { userInitialized } = useUser();
  const { status } = useUserRouteVerification();

  return userInitialized && status === "done";
};
