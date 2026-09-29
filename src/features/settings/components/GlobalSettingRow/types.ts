import { SettingOption } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface GlobalSettingRowProps {
  option: SettingOption;
  value: unknown;
  onChange: (value: unknown) => void;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}
