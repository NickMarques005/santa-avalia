import React from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import styles from "./ResponseCheckboxesField.module.scss";
import { ResponseCheckboxesFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import ResponseOtherInput from "../ResponseOtherInput";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import {
  getOtherText,
  isOtherValue,
  makeOtherValue,
} from "@/shared/lib/validation/question-answer-validation";

const ResponseCheckboxesField: React.FC<ResponseCheckboxesFieldProps> = ({
  questionId,
  config,
  value = [],
  onChange,
  readOnly = false,
  //showValidation = false,
  //validationError,
  className,
  themeColor = "blue",
}) => {
  const selectedValues = (value as string[]) || [];
  const controlColor = getThemeColor(themeColor);
  const allowOther = !!config.optionsConfig?.allowOther;
  const otherValue = selectedValues.find(isOtherValue);
  const isOtherChecked = otherValue !== undefined;

  const handleOtherToggle = () => {
    if (readOnly) return;
    onChange?.(
      isOtherChecked
        ? selectedValues.filter((id) => !isOtherValue(id))
        : [...selectedValues, makeOtherValue("")],
    );
  };

  const handleOtherText = (text: string) =>
    onChange?.(
      selectedValues.map((id) => (isOtherValue(id) ? makeOtherValue(text) : id)),
    );

  const handleOptionToggle = (optionId: string) => {
    if (readOnly) return;

    const newValues = selectedValues.includes(optionId)
      ? selectedValues.filter((id) => id !== optionId)
      : [...selectedValues, optionId];

    onChange?.(newValues);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <div className={styles.optionsList}>
        {config.options && config.options.length > 0 ? (
          config.options.map((option) => {
            const isChecked = selectedValues.includes(option.id);

            return (
              <label
                key={option.id}
                className={clsx(
                  styles.optionLabel,
                  "theme-choice-container",
                  isChecked && styles.selected,
                  isChecked && "theme-choice-selected",
                  readOnly && styles.readOnly,
                )}
              >
                <DefaultCheckbox
                  id={`${questionId}-${option.id}`}
                  name={questionId}
                  checked={isChecked}
                  onChange={() => handleOptionToggle(option.id)}
                  disabled={readOnly}
                  size={20}
                  color={controlColor}
                />
                <span className={styles.optionText}>{option.label}</span>
              </label>
            );
          })
        ) : (
          <p className={styles.noOptions}>Sem opções disponíveis</p>
        )}
        {allowOther && (
          <>
            <label
              className={clsx(
                styles.optionLabel,
                "theme-choice-container",
                isOtherChecked && styles.selected,
                isOtherChecked && "theme-choice-selected",
                readOnly && styles.readOnly,
              )}
            >
              <DefaultCheckbox
                id={`${questionId}-other`}
                name={questionId}
                checked={isOtherChecked}
                onChange={handleOtherToggle}
                disabled={readOnly}
                size={20}
                color={controlColor}
              />
              <span className={styles.optionText}>
                {config.optionsConfig?.otherLabel || OTHER_DEFAULT_LABEL}
              </span>
            </label>
            {isOtherChecked && (
              <ResponseOtherInput
                id={`${questionId}-other-text`}
                value={getOtherText(otherValue)}
                onChange={handleOtherText}
                readOnly={readOnly}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ResponseCheckboxesField;
