// src/shared/hooks/navigation/nav-types/useEventNavigation.ts
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";

interface NavigateParams {
  replace?: boolean;
  state?: Record<string, unknown>;
}

/** substitui o token :slug em um template path */
function fillSlug(template: string, slug: string) {
  const safe = encodeURIComponent(String(slug));
  return template.replace(/:slug/g, safe);
}

export const useEventNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  const navigateToEventsRoot = (params?: NavigateParams) =>
    navigateTo(CompleteEventPaths.ROOT, params);

  const hardNavigateToEventsRoot = () =>
    hardNavigateTo(CompleteEventPaths.ROOT);

  const navigateToEventView = (slug: string, params?: NavigateParams) => {
    const path = fillSlug(CompleteEventPaths.SLUG_ROUTE, slug);
    return navigateTo(path, params);
  };

  const hardNavigateToEventView = (slug: string) => {
    const path = fillSlug(CompleteEventPaths.SLUG_ROUTE, slug);
    return hardNavigateTo(path);
  };

  // EDIT routes (editor)
  const navigateToEventEditRoot = (slug: string, params?: NavigateParams) => {
    const path = fillSlug(CompleteCurrentEventEditPaths.ROOT, slug);
    return navigateTo(path, params);
  };

  const hardNavigateToEventEditRoot = (slug: string) => {
    const path = fillSlug(CompleteCurrentEventEditPaths.ROOT, slug);
    return hardNavigateTo(path);
  };

  const navigateToEventEditSub = (
    slug: string,
    subKey: keyof typeof CompleteCurrentEventEditPaths,
    params?: NavigateParams
  ) => {
    const template = (CompleteCurrentEventEditPaths as Record<string, string>)[subKey];
    if (!template) {
      return navigateToEventEditRoot(slug, params);
    }
    const path = fillSlug(template, slug);
    return navigateTo(path, params);
  };

  const hardNavigateToEventEditSub = (
    slug: string,
    subKey: keyof typeof CompleteCurrentEventEditPaths
  ) => {
    const template = (CompleteCurrentEventEditPaths as Record<string, string>)[subKey];
    if (!template) return hardNavigateToEventEditRoot(slug);
    const path = fillSlug(template, slug);
    return hardNavigateTo(path);
  };

  // LIVE routes (em-andamento)
  const navigateToEventLiveRoot = (slug: string, params?: NavigateParams) => {
    const path = fillSlug(CompleteCurrentEventLivePaths.ROOT, slug);
    return navigateTo(path, params);
  };

  const hardNavigateToEventLiveRoot = (slug: string) => {
    const path = fillSlug(CompleteCurrentEventLivePaths.ROOT, slug);
    return hardNavigateTo(path);
  };

  const navigateToEventLiveSub = (
    slug: string,
    subKey: keyof typeof CompleteCurrentEventLivePaths,
    params?: NavigateParams
  ) => {
    const template = (CompleteCurrentEventLivePaths as Record<string, string>)[subKey];
    if (!template) return navigateToEventLiveRoot(slug, params);
    const path = fillSlug(template, slug);
    return navigateTo(path, params);
  };

  const hardNavigateToEventLiveSub = (
    slug: string,
    subKey: keyof typeof CompleteCurrentEventLivePaths
  ) => {
    const template = (CompleteCurrentEventLivePaths as Record<string, string>)[subKey];
    if (!template) return hardNavigateToEventLiveRoot(slug);
    const path = fillSlug(template, slug);
    return hardNavigateTo(path);
  };

  return {
    navigateToEventsRoot,
    hardNavigateToEventsRoot,

    navigateToEventView,
    hardNavigateToEventView,

    navigateToEventEditRoot,
    hardNavigateToEventEditRoot,
    navigateToEventEditSub,
    hardNavigateToEventEditSub,

    navigateToEventLiveRoot,
    hardNavigateToEventLiveRoot,
    navigateToEventLiveSub,
    hardNavigateToEventLiveSub,
  };
};

export type UseEventNavigation = ReturnType<typeof useEventNavigation>;
export default useEventNavigation;