export interface AdminLayoutConfig {
  hideMobileHeader?: boolean;
  hideAdminSidebar?: boolean;
  hideMobileSidebar?: boolean;
  hideChatPanel?: boolean;
  customMainClassName?: string;
}

export interface AdminLayoutContext {
  config: AdminLayoutConfig;
  updateConfig?: (config: Partial<AdminLayoutConfig>) => void;
}

export const DEFAULT_ADMIN_LAYOUT_CONFIG: AdminLayoutConfig = {
  hideMobileHeader: false,
  hideAdminSidebar: false,
  hideMobileSidebar: false,
  hideChatPanel: false,
};
