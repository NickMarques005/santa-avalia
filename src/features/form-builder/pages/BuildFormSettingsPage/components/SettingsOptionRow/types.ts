import { SettingOption } from "@/shared/constants/config/formSettings.config";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SettingsOptionRowProps {
  option: SettingOption;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}