import type { IconType } from "react-icons";
/** Campos mínimos que todo meta deve ter */
export type ViewMetaBase<ViewType extends string> = {
  id: ViewType;
  title: string;
  description: string;
  icon?: IconType | null;
  [key: string]: unknown;
};
export type ViewMeta<ViewType extends string = string, Extra extends Record<string, unknown> = Record<string, unknown>> = ViewMetaBase<ViewType> & Extra;
export type NavHistoryItem<ViewType extends string> = {
  view: ViewType;
  ts: number;
};
export interface InternalNavigationState<ViewType extends string> {
  currentView: ViewType;
  history: NavHistoryItem<ViewType>[];
  isNavigatingForward: boolean;
}

/**
 * API exposta pelo provider / hook.
 */
export interface InternalNavigationApi<ViewType extends string = string, Meta extends ViewMeta<ViewType> = ViewMeta<ViewType>> {
  // estado
  currentView: ViewType;
  currentViewMeta?: Meta;
  history: NavHistoryItem<ViewType>[];
  isNavigatingForward: boolean;

  // ações
  navigateTo: (view: ViewType) => void;
  goBack: () => void;
  canGoBack: () => boolean;
  reset: (view?: ViewType) => void;

  // helpers relacionados a metadados
  getViewMeta?: (view: ViewType) => Meta | undefined;
  viewMetadata?: Partial<Record<ViewType, Meta>>;
}

/** Props do provider */
export interface InternalNavigationProviderProps<ViewType extends string = string, Meta extends ViewMeta<ViewType> = ViewMeta<ViewType>> {
  initialView: ViewType;
  children: React.ReactNode;
  maxHistory?: number;
  viewMetadata?: Partial<Record<ViewType, Meta>>;
}