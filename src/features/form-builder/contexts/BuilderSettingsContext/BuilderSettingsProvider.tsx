import React, { useMemo } from "react";
import { BuilderSettingsContext } from "./BuilderSettingsContext";
import { BuilderSettingsProviderProps } from "./types";
import { useFormBuilderStore } from "@/app/stores/form-builder";

const BuilderSettingsProvider: React.FC<BuilderSettingsProviderProps> = ({ children }) => {
  const formSettings = useFormBuilderStore((state) => state.settings.settings);
  const updateFormSetting = useFormBuilderStore((state) => state.updateSetting);
  const getFormSetting = useFormBuilderStore((state) => state.getSetting);
  const resetFormSettings = useFormBuilderStore((state) => state.resetSettings);

  const isFormSettingEnabled = useMemo(() => (settingKey: string): boolean => {
    const value = getFormSetting(settingKey);
    return Boolean(value);
  }, [getFormSetting]);

  const value = useMemo(
    () => ({
      formSettings,
      updateFormSetting,
      getFormSetting,
      resetFormSettings,
      isFormSettingEnabled,
    }),
    [formSettings, updateFormSetting, getFormSetting, resetFormSettings, isFormSettingEnabled]
  );

  return (
    <BuilderSettingsContext.Provider value={value}>
      {children}
    </BuilderSettingsContext.Provider>
  );
};

export default BuilderSettingsProvider;