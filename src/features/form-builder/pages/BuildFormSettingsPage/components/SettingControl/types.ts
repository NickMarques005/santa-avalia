import { SettingOption } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface SettingsControlProps {
  option: SettingOption;
  value: any;
  onChange: (value: any) => void;
  themeColor: FormThemeColor;
  disabled?: boolean;
  onEditClick?: () => void;
  metaValue?: any;
  onMetaChange?: (value: any) => void;
}