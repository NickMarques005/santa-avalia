import { JSX, useCallback, useMemo, useState } from "react";
import { InternalNavigationContext } from "./InternalNavigationContext";
import type {
  InternalNavigationApi,
  InternalNavigationProviderProps,
  InternalNavigationState,
  NavHistoryItem,
  ViewMeta,
} from "./types";

export function InternalNavigationProvider<
  ViewType extends string = string,
  Meta extends ViewMeta<ViewType> = ViewMeta<ViewType>
>({
  initialView,
  children,
  maxHistory = 50,
  viewMetadata,
}: InternalNavigationProviderProps<ViewType, Meta>): JSX.Element {
  const [state, setState] = useState<InternalNavigationState<ViewType>>({
    currentView: initialView,
    history: [{ view: initialView, ts: Date.now() }],
    isNavigatingForward: true,
  });

  const navigateTo = useCallback(
    (view: ViewType) => {
      setState((prev) => {
        if (prev.currentView === view) return prev;
        const newHistory: NavHistoryItem<ViewType>[] = [
          ...prev.history,
          { view, ts: Date.now() },
        ].slice(-maxHistory);
        return {
          currentView: view,
          history: newHistory,
          isNavigatingForward: true,
        };
      });
    },
    [maxHistory]
  );

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.history.length <= 1) return prev;
      const newHistory = prev.history.slice(0, -1);
      const prevItem = newHistory[newHistory.length - 1];
      return {
        currentView: prevItem.view,
        history: newHistory,
        isNavigatingForward: false,
      };
    });
  }, []);

  const canGoBack = useCallback(() => state.history.length > 1, [state.history]);

  const reset = useCallback(
    (view?: ViewType) => {
      const root = view ?? initialView;
      setState({
        currentView: root,
        history: [{ view: root, ts: Date.now() }],
        isNavigatingForward: true,
      });
    },
    [initialView]
  );

  const currentViewMeta = useMemo(() => {
    if (!viewMetadata) return undefined;
    return viewMetadata[state.currentView];
  }, [viewMetadata, state.currentView]);

  const getViewMeta = useCallback(
    (view: ViewType): Meta | undefined => {
      return viewMetadata ? viewMetadata[view] : undefined;
    },
    [viewMetadata]
  );

  const api = useMemo<InternalNavigationApi<ViewType, Meta>>(
    () => ({
      currentView: state.currentView,
      currentViewMeta,
      history: state.history,
      isNavigatingForward: state.isNavigatingForward,
      navigateTo,
      goBack,
      canGoBack,
      reset,
      getViewMeta,
      viewMetadata,
    }),
    [
      state,
      currentViewMeta,
      navigateTo,
      goBack,
      canGoBack,
      reset,
      getViewMeta,
      viewMetadata,
    ]
  );

  return (
    <InternalNavigationContext.Provider value={api as unknown as InternalNavigationApi}>
      {children}
    </InternalNavigationContext.Provider>
  );
}