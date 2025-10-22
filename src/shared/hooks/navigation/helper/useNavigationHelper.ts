import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { useLocation, useNavigate } from "react-router-dom";

interface NavigateOptions {
  /** Substituir a rota atual no histórico? (replace) */
  replace?: boolean;
  /** Estado para passar para a rota (ex: dados temporários) */
  state?: Record<string, unknown>;
}

/**
 * Hook de navegação
 * Inclui funções para:
 * - Navegação SPA via React Router (push/replace)
 * - Navegação forçada com recarregamento completo (hard reload)
 * - Abrir nova aba/janela (external)
 */
export const useNavigationHelper = () => {
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Navegação SPA dentro do app usando React Router.
   * Usa push (replace=false) por padrão para manter histórico.
   * Use replace=true para substituir rota atual (ex: após login).
   *
   * @param path Rota para navegar, ex: "/dashboard"
   * @param options Configurações extras: replace, state
   */
  const navigateTo = (path: string, options?: NavigateOptions) => {
    navigate(path, {
      replace: options?.replace ?? false,
      state: options?.state,
    });
  };

  /**
   * Volta para a rota anterior no histórico do navegador caso esteja dentro da pilha do app.
   * - expectedPath: rota que esperamos que seja a anterior
   * - fallbackPath: rota para onde ir caso não seja possível voltar
   */
  const navigateBack = (expectedPath?: string, fallbackPath: string = AuthPaths.SIGNIN) => {
    // rota salva no estado (quando navegamos com state: { from: location })
    const fromPath = location.state?.from?.pathname as string | undefined;

    // helper pra checar referrer (document.referrer) de forma segura
    const referrerMatches = (target?: string) => {
      if (!target || !document.referrer) return false;
      try {
        const ref = new URL(document.referrer);
        return ref.pathname === target || ref.href.endsWith(target);
      } catch {
        return document.referrer.endsWith(target);
      }
    };

    // Se foi passado expectedPath, precisamos garantir que o "anterior" condiz com ele
    if (expectedPath) {
      // se a rota anterior está registrada no state e bate -> voltar no histórico
      if (fromPath === expectedPath) {
        navigate(-1);
        return;
      }

      // se o referrer do navegador aponta para a expectedPath -> voltar
      if (referrerMatches(expectedPath)) {
        navigate(-1);
        return;
      }

      // se há histórico suficiente, uma heurística: se history.length>1 tenta voltar,
      // mas só faça isso se não houver risco de sair pro domínio externo inesperado.
      // Aqui preferimos navegação determinística -> redireciona para expectedPath
      navigate(expectedPath, { replace: true });
      return;
    }

    // se não passou expectedPath:
    // se state.from existe -> volta
    if (fromPath) {
      navigate(-1);
      return;
    }

    // se o browser tem histórico (mais de 1) -> tenta voltar
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    // fallback definitivo
    navigate(fallbackPath, { replace: true });
  };

  /**
   * Navegação forçada que recarrega toda a página.
   * Use para sair do app, logout, ou para garantir que tudo seja recarregado.
   *
   * @param url URL completa para carregar, pode ser externa ou interna
   */
  const hardNavigateTo = (url: string) => {
    window.location.href = url;
  };

  /**
   * Abre uma URL em uma nova aba ou janela.
   *
   * @param url URL para abrir
   * @param newTab Se true, abre em nova aba. Default true.
   */
  const openInNewTab = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      // Abre na mesma aba — equivale a hardNavigateTo
      window.location.href = url;
    }
  };

  return {
    navigateTo,
    navigateBack,
    hardNavigateTo,
    openInNewTab,
  };
};
