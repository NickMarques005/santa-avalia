import { FormSettings } from "@/features/form/types/form-settings.types";

export interface BuilderSettingsContextValue {
  formSettings: FormSettings;
  updateFormSetting: (settingKey: string, value: unknown) => void;
  getFormSetting: (settingKey: string) => unknown;
  resetFormSettings: () => void;
  isFormSettingEnabled: (settingKey: string) => boolean;
}

export interface BuilderSettingsProviderProps {
  children: React.ReactNode;
}