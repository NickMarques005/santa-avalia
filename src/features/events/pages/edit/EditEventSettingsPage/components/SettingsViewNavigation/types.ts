import { SettingsViewType } from "../../../../../types/edit/settings.view.types";

export interface SettingsViewNavigationProps {
  currentView: SettingsViewType;
  isNavigatingForward: boolean;
  renderView: (view: SettingsViewType) => React.ReactElement | null;
  showBackBar?: boolean;

}