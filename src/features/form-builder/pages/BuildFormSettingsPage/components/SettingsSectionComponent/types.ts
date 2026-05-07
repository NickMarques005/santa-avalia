import { SettingSection } from "@/shared/types/features/form/form-settings.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface SettingsSectionComponentProps {
  section: SettingSection;
  themeColor?: FormThemeColor;
}