import { SettingOption } from "@/shared/constants/config/formSettings.config";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface SettingsOptionRowProps {
  option: SettingOption;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}