import { useContext } from "react";
import { InternalNavigationContext } from "./InternalNavigationContext";
import type { InternalNavigationApi, ViewMeta } from "./types";

/**
 * Hook consumidor genérico com fallback seguro.
 */
export const useInternalNavigation = <
  ViewType extends string = string,
  Meta extends ViewMeta<ViewType> = ViewMeta<ViewType>
>(): InternalNavigationApi<ViewType, Meta> => {
  const ctx = useContext(InternalNavigationContext);

  if (!ctx) {
    console.warn(
      "useInternalNavigation: Provider não encontrado. Retornando fallback."
    );

    // Fallback seguro
    const fallback: InternalNavigationApi<ViewType, Meta> = {
      currentView: "" as ViewType,
      currentViewMeta: undefined,
      history: [],
      isNavigatingForward: true,
      navigateTo: (view: ViewType) => {
        console.warn(
          `useInternalNavigation: navigateTo(${view}) chamado sem Provider.`
        );
      },
      goBack: () => {
        console.warn("useInternalNavigation: goBack() chamado sem Provider.");
      },
      canGoBack: () => {
        console.warn("useInternalNavigation: canGoBack() chamado sem Provider.");
        return false;
      },
      reset: (view?: ViewType) => {
        console.warn(
          `useInternalNavigation: reset(${view}) chamado sem Provider.`
        );
      },
      getViewMeta: (view: ViewType) => {
        console.warn(
          `useInternalNavigation: getViewMeta(${view}) chamado sem Provider.`
        );
        return undefined;
      },
      viewMetadata: undefined,
    };
    return fallback;
  }

  return ctx as unknown as InternalNavigationApi<ViewType, Meta>;
};