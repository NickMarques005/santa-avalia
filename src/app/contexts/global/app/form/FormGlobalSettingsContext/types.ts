import { FormGlobalSettings, UpdateFormGlobalSettingsValues } from "@/features/settings/types/formGlobalSettings.types";

export interface FormGlobalSettingsContextValue {
  settings: FormGlobalSettings | null;
  isLoading: boolean;
  updateSettings: (values: UpdateFormGlobalSettingsValues) => void;
  isUpdating: boolean;
}
