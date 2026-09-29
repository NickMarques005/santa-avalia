import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { useLocation, useNavigate } from "react-router-dom";
import {
  hardNavigateTo,
  openInNewTab,
} from "@/shared/lib/navigation/hardNavigation";

interface NavigateOptions {
  replace?: boolean;
  state?: Record<string, unknown>;
}

export const useNavigationHelper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateTo = (path: string, options?: NavigateOptions) => {
    navigate(path, {
      replace: options?.replace ?? false,
      state: options?.state,
    });
  };

  const navigateBack = (
    expectedPath?: string,
    fallbackPath: string = AuthPaths.SIGNIN,
  ) => {
    const fromPath = location.state?.from?.pathname as string | undefined;

    const referrerMatches = (target?: string) => {
      if (!target || !document.referrer) return false;
      try {
        const ref = new URL(document.referrer);
        return ref.pathname === target || ref.href.endsWith(target);
      } catch {
        return document.referrer.endsWith(target);
      }
    };

    // Sem `expectedPath`, `document.referrer` é o único sinal de que a
    // entrada anterior do histórico pertence ao próprio app — sem ele,
    // `history.length > 1` também é verdadeiro vindo de fora (link
    // compartilhado aberto a partir de outro site), e `navigate(-1)`
    // mandaria o usuário de volta pra fora do app em vez de ficar nele.
    const isSameOriginReferrer = () => {
      if (!document.referrer) return false;
      try {
        return new URL(document.referrer).origin === window.location.origin;
      } catch {
        return false;
      }
    };

    if (expectedPath) {
      if (fromPath === expectedPath) {
        navigate(-1);
        return;
      }
      if (referrerMatches(expectedPath)) {
        navigate(-1);
        return;
      }
      navigate(expectedPath, { replace: true });
      return;
    }

    if (fromPath) {
      navigate(-1);
      return;
    }

    if (isSameOriginReferrer() && window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate(fallbackPath, { replace: true });
  };

  return {
    navigateTo,
    navigateBack,
    hardNavigateTo,
    openInNewTab,
  };
};
