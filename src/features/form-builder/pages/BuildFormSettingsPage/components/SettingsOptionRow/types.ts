import { SettingOption } from "@/features/form-builder/constants/formSettings.config";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SettingsOptionRowProps {
  option: SettingOption;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}