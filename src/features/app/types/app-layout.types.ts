export interface AppLayoutConfig {
  hideMobileHeader?: boolean;
  hideDesktopSidebar?: boolean;
  hideMobileSidebar?: boolean;
  customMainClassName?: string;
}

/**
 * Contexto completo do AppLayout disponível para rotas filhas
 */
export interface AppLayoutContext {
  config: AppLayoutConfig;
  updateConfig?: (config: Partial<AppLayoutConfig>) => void;
  // Abre a sidebar mobile do app — para headers próprios que substituem o MobileAppHeader.
  openMobileMenu?: () => void;
}

/**
 * Configuração padrão do layout
 */
export const DEFAULT_APP_LAYOUT_CONFIG: AppLayoutConfig = {
  hideMobileHeader: false,
  hideDesktopSidebar: false,
  hideMobileSidebar: false,
};