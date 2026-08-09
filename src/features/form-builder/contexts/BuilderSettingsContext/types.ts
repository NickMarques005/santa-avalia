import { FormSettings } from "@/features/form/types/form-settings.types";

export interface BuilderSettingsContextValue {
  formSettings: FormSettings;
  updateFormSetting: (settingKey: string, value: any) => void;
  getFormSetting: (settingKey: string) => any;
  resetFormSettings: () => void;
  isFormSettingEnabled: (settingKey: string) => boolean;
}

export interface BuilderSettingsProviderProps {
  children: React.ReactNode;
}