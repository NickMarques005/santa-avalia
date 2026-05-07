import { SettingOption } from "@/shared/types/features/form/form-settings.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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