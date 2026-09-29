import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";

interface NavigateParams {
  replace?: boolean;
  state?: Record<string, unknown>;
}

/** substitui o token :id em um template path */
function fillId(template: string, id: string) {
  const safe = encodeURIComponent(String(id));
  return template.replace(/:id/g, safe);
}

export const useEventNavigation = () => {
  const { navigateTo, hardNavigateTo, openInNewTab } = useNavigationHelper();

  const navigateToEventsRoot = (params?: NavigateParams) =>
    navigateTo(CompleteEventPaths.ROOT, params);

  const hardNavigateToEventsRoot = () =>
    hardNavigateTo(CompleteEventPaths.ROOT);

  const navigateToEventView = (id: string, params?: NavigateParams) => {
    const path = fillId(CompleteEventPaths.ID_ROUTE, id);
    return navigateTo(path, params);
  };

  const hardNavigateToEventView = (id: string) => {
    const path = fillId(CompleteEventPaths.ID_ROUTE, id);
    return hardNavigateTo(path);
  };

  // EDIT routes (editor)
  const navigateToEventEditRoot = (id: string, params?: NavigateParams) => {
    const path = fillId(CompleteCurrentEventEditPaths.ROOT, id);
    return navigateTo(path, params);
  };

  const hardNavigateToEventEditRoot = (id: string) => {
    const path = fillId(CompleteCurrentEventEditPaths.ROOT, id);
    return hardNavigateTo(path);
  };

  // Usado após duplicar um evento: abre o duplicado em nova aba, mantendo o
  // usuário na tela do evento original em vez de navegar pra longe dele.
  const openEventEditRootInNewTab = (id: string) => {
    const path = fillId(CompleteCurrentEventEditPaths.ROOT, id);
    return openInNewTab(path);
  };

  const navigateToEventEditSub = (
    id: string,
    subKey: keyof typeof CompleteCurrentEventEditPaths,
    params?: NavigateParams
  ) => {
    const template = (CompleteCurrentEventEditPaths as Record<string, string>)[subKey];
    if (!template) {
      return navigateToEventEditRoot(id, params);
    }
    const path = fillId(template, id);
    return navigateTo(path, params);
  };

  const hardNavigateToEventEditSub = (
    id: string,
    subKey: keyof typeof CompleteCurrentEventEditPaths
  ) => {
    const template = (CompleteCurrentEventEditPaths as Record<string, string>)[subKey];
    if (!template) return hardNavigateToEventEditRoot(id);
    const path = fillId(template, id);
    return hardNavigateTo(path);
  };

  // LIVE routes (em-andamento)
  const navigateToEventLiveRoot = (id: string, params?: NavigateParams) => {
    const path = fillId(CompleteCurrentEventLivePaths.ROOT, id);
    return navigateTo(path, params);
  };

  const hardNavigateToEventLiveRoot = (id: string) => {
    const path = fillId(CompleteCurrentEventLivePaths.ROOT, id);
    return hardNavigateTo(path);
  };

  const navigateToEventLiveSub = (
    id: string,
    subKey: keyof typeof CompleteCurrentEventLivePaths,
    params?: NavigateParams
  ) => {
    const template = (CompleteCurrentEventLivePaths as Record<string, string>)[subKey];
    if (!template) return navigateToEventLiveRoot(id, params);
    const path = fillId(template, id);
    return navigateTo(path, params);
  };

  const hardNavigateToEventLiveSub = (
    id: string,
    subKey: keyof typeof CompleteCurrentEventLivePaths
  ) => {
    const template = (CompleteCurrentEventLivePaths as Record<string, string>)[subKey];
    if (!template) return hardNavigateToEventLiveRoot(id);
    const path = fillId(template, id);
    return hardNavigateTo(path);
  };

  // PROJECT_DETAIL tem um 2º token (:projectId) que navigateToEventLiveSub
  // não preenche — usado pelo hover/drawer de detalhes da sessão pra navegar
  // direto pro projeto clicado.
  const navigateToEventLiveProjectDetail = (
    id: string,
    projectId: string,
    params?: NavigateParams
  ) => {
    const template = CompleteCurrentEventLivePaths.PROJECT_DETAIL;
    const path = fillId(template, id).replace(":projectId", encodeURIComponent(projectId));
    return navigateTo(path, params);
  };

  return {
    navigateToEventsRoot,
    hardNavigateToEventsRoot,

    navigateToEventView,
    hardNavigateToEventView,

    navigateToEventEditRoot,
    hardNavigateToEventEditRoot,
    openEventEditRootInNewTab,
    navigateToEventEditSub,
    hardNavigateToEventEditSub,

    navigateToEventLiveRoot,
    hardNavigateToEventLiveRoot,
    navigateToEventLiveSub,
    hardNavigateToEventLiveSub,
    navigateToEventLiveProjectDetail,
  };
};

export type UseEventNavigation = ReturnType<typeof useEventNavigation>;
export default useEventNavigation;
