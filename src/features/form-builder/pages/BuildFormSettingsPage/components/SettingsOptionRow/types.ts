import type { SettingOption } from "@/shared/types/form/form-settings.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface SettingsOptionRowProps {
  option: SettingOption;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}