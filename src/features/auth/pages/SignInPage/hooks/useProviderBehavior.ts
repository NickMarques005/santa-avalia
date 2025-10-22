import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { SSOProvider } from "@/shared/types/auth/authProvider.types";

export const useProviderBehavior = () => {
  const { navigateToRedirectProvider } = useAuthNavigation();

  const goToProviderRedirect = (provider: SSOProvider) => {
    navigateToRedirectProvider({
    });
  };

  return {
    goToProviderRedirect,
  };
};
