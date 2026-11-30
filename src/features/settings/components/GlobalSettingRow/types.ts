import { SettingOption } from "@/shared/types/form/form-settings.types";
import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface GlobalSettingRowProps {
  option: SettingOption;
  value: unknown;
  onChange: (value: unknown) => void;
  themeColor?: FormThemeColor;
  disabled?: boolean;
}
