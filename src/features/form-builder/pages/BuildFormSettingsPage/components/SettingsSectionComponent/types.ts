import { SettingSection } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SettingsSectionComponentProps {
  section: SettingSection;
  themeColor?: FormThemeColor;
}