import type { SettingOption } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SettingsOptionRowProps {
  option: SettingOption;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}