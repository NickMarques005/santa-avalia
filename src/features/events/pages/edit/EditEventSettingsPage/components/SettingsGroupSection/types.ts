import { SettingsViewType } from "../../../../../types/edit/settings.view.types";

export interface SettingsGroupSectionProps {
  onNavigate: (view: SettingsViewType) => void;
}