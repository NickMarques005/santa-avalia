import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./ResponseDropdownField.module.scss";
import { ResponseDropdownFieldProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ResponseOtherInput from "../ResponseOtherInput";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import {
  getOtherText,
  isOtherValue,
  makeOtherValue,
  OTHER_OPTION_ID,
} from "@/shared/lib/validation/question-answer-validation";

const ResponseDropdownField: React.FC<ResponseDropdownFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
  themeColor = "blue",
}) => {
  const selectedValue = value as string | undefined;

  // Converte opções do config para formato do SelectDropdown
  const dropdownOptions = useMemo(() => {
    if (!config.options || config.options.length === 0) {
      return [];
    }

    const items = config.options.map((option) => ({
      value: option.id,
      label: option.label,
    }));
    return config.optionsConfig?.allowOther
      ? [
          ...items,
          {
            value: OTHER_OPTION_ID,
            label: config.optionsConfig.otherLabel || OTHER_DEFAULT_LABEL,
          },
        ]
      : items;
  }, [config.options, config.optionsConfig]);

  const isOtherSelected = isOtherValue(selectedValue);

  const handleChange = (newValue?: string) => {
    if (readOnly) return;
    // "Limpar seleção" chega como undefined e desfaz a resposta.
    onChange?.(newValue === undefined ? undefined : newValue === OTHER_OPTION_ID ? makeOtherValue("") : newValue);
  };

  // Se não tem opções, mostra mensagem
  if (dropdownOptions.length === 0) {
    return (
      <div className={clsx(styles.fieldWrapper, className)}>
        <div className={styles.emptyState}>
          <span>Sem opções disponíveis</span>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <SelectDropdown
        options={dropdownOptions}
        selected={isOtherSelected ? OTHER_OPTION_ID : selectedValue || ""}
        onChange={handleChange}
        showClearOption
        placeholder={config.placeholder || "Selecione uma opção"}
        variant="none"
        readOnly={readOnly}
        containerClassName={clsx(
          styles.dropdownContainer,
          showValidation && validationError && styles.invalid,
        )}
        dropdownClassName={clsx(
          styles.dropdown,
          themeColor && `theme-${themeColor}`,
        )}
        dropdownOptionActiveClassName="theme-dropdown-option-active"
        toggleDropdownStyle={{
          minWidth: "200px",
          maxWidth: "400px",
        }}
        dropdownMaxWidth={400}
      />
      {isOtherSelected && (
        <ResponseOtherInput
          id={`${questionId}-other-text`}
          value={getOtherText(selectedValue as string)}
          onChange={(text) => onChange?.(makeOtherValue(text))}
          readOnly={readOnly}
        />
      )}
    </div>
  );
};

export default ResponseDropdownField;
