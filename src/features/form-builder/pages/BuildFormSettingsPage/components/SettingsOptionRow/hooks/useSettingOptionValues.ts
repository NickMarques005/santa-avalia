import { useEffect, useState } from "react";
import { useBuilderSettings } from "@/features/form-builder/contexts/BuilderSettingsContext/useBuilderSettings";
import type { SettingOption } from "@/features/form/types/form-settings.types";
import {
  DEFAULT_FORM_MAX_SCORE,
  averageScoreError,
  averageScoreStep,
  defaultAverageScore,
  rescaleAverageScore,
} from "@/features/form/helpers/averageScoreRules.helper";

/**
 * Valor principal + campo meta de uma opção de configuração, com as regras entre configurações:
 * - `rescaleSettingKeys`: ao mudar este valor, as configurações ligadas acompanham na mesma proporção;
 * - `metaMaxSettingKey`: o meta fica entre 0 e o valor daquela configuração (exclusive). Valor inválido fica só no
 *   campo, com a mensagem — não vai para o formulário (nem para o autosave).
 */
export const useSettingOptionValues = (option: SettingOption, disabled: boolean) => {
  const { getFormSetting, updateFormSetting } = useBuilderSettings();

  const value = getFormSetting(option.settingKey);
  const metaValue: number | undefined = option.metaSettingKey ? (getFormSetting(option.metaSettingKey) as number | undefined) : undefined;

  const dynamicMax: number | undefined = option.metaMaxSettingKey
    ? Number(getFormSetting(option.metaMaxSettingKey)) || DEFAULT_FORM_MAX_SCORE
    : undefined;
  const metaMax = dynamicMax ?? option.metaMax;
  const metaStep = dynamicMax !== undefined ? averageScoreStep(dynamicMax) : option.metaStep;
  const metaDefault = dynamicMax !== undefined ? defaultAverageScore(dynamicMax) : option.metaDefaultValue;

  // O campo guarda o texto digitado; o formulário só recebe valores válidos.
  const [metaInput, setMetaInput] = useState(String(metaValue ?? metaDefault ?? ""));
  useEffect(() => setMetaInput(String(metaValue ?? metaDefault ?? "")), [metaValue, metaDefault]);
  const metaError = dynamicMax !== undefined && metaInput !== "" ? averageScoreError(Number(metaInput), dynamicMax) : null;

  const handleChange = (next: unknown) => {
    if (disabled) return;
    const previous = Number(value);
    if (option.rescaleSettingKeys && typeof next === "number" && previous > 0 && next > 0 && next !== previous) {
      option.rescaleSettingKeys.forEach((key) => {
        const current = getFormSetting(key);
        if (typeof current === "number") updateFormSetting(key, rescaleAverageScore(current, previous, next));
      });
    }
    // Ligou a opção sem um meta válido: começa no padrão (metade da escala, quando o teto é dinâmico). Grava ANTES
    // da própria opção — o backend recusa média ligada sem valor.
    if (next === true && option.metaSettingKey && metaDefault !== undefined) {
      const invalid = metaValue === undefined || (dynamicMax !== undefined && averageScoreError(metaValue, dynamicMax) !== null);
      if (invalid) updateFormSetting(option.metaSettingKey, metaDefault);
    }
    updateFormSetting(option.settingKey, next);
  };

  const handleMetaInput = (raw: string) => {
    if (disabled || !option.metaSettingKey) return;
    setMetaInput(raw);
    const parsed = Number(raw.replace(",", "."));
    if (raw.trim() === "" || Number.isNaN(parsed)) return;
    if (dynamicMax !== undefined && averageScoreError(parsed, dynamicMax)) return;
    updateFormSetting(option.metaSettingKey, parsed);
  };

  return {
    value,
    metaValue,
    metaInput,
    metaError,
    metaMin: dynamicMax !== undefined ? 0 : option.metaMin,
    metaMax,
    metaStep,
    handleChange,
    handleMetaInput,
  };
};
