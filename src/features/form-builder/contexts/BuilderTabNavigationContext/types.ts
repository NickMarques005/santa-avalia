import { ReactNode } from "react";

export type BuilderTabSection = "form" | "templates" | "recent" | "settings";

export interface BuilderTabNavigationContextValue {
  // Tab atual
  activeTab: BuilderTabSection;

  // Navegação entre tabs
  goToFormTab: () => void;
  goToTemplatesTab: () => void;
  goToSettingsTab: () => void;
  moveToTab: (tab: BuilderTabSection) => void;

  // Handler genérico
  onTabChange: (tab: BuilderTabSection) => void;
}

export interface BuilderTabNavigationProviderProps {
  children: ReactNode;
}
