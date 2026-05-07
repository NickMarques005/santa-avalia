import { useBuilderSettings } from "@/features/form-builder/contexts/BuilderSettingsContext/useBuilderSettings";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useMemo } from "react";

export const useAppFormSettings = () => {
  const { currentForm, isLoading: isFormLoading } = useCurrentBuildForm();
  const {
    formSettings,
    updateFormSetting,
    getFormSetting,
    resetFormSettings,
    isFormSettingEnabled,
  } = useBuilderSettings();

  // Verifica se o formulário tem configurações carregadas
  const hasSettings = useMemo(() => {
    return currentForm?.settings !== undefined && currentForm?.settings !== null;
  }, [currentForm]);

  // Status de carregamento
  const isLoading = isFormLoading;

  return {
    // Dados
    formSettings,
    hasSettings,
    isLoading,
    currentForm,

    // Métodos
    updateFormSetting,
    getFormSetting,
    resetFormSettings,
    isFormSettingEnabled,
  };
};