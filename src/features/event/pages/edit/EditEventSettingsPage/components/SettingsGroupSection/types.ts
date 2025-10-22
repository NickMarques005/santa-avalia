import { SettingsViewType } from "../../types/settings.view.types";

export interface SettingsGroupSectionProps {
  onNavigate: (view: SettingsViewType) => void;
}