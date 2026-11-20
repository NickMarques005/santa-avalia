import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import styles from "./ResponseMultipleChoiceField.module.scss";
import { ResponseMultipleChoiceFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import ResponseOtherInput from "../ResponseOtherInput";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import {
  getOtherText,
  isOtherValue,
  makeOtherValue,
} from "@/shared/lib/validation/question-answer-validation";

const ResponseMultipleChoiceField: React.FC<
  ResponseMultipleChoiceFieldProps
> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  //showValidation = false,
  //validationError,
  className,
  themeColor = "blue",
}) => {
  const selectedValue = value as string | undefined;
  const controlColor = getThemeColor(themeColor);
  const allowOther = !!config.optionsConfig?.allowOther;
  const isOtherSelected = isOtherValue(selectedValue);

  const handleOptionChange = (optionId: string) => {
    if (readOnly) return;
    onChange?.(optionId);
  };

  // Clicar de novo na opção marcada desfaz a resposta.
  const handleUncheck = () => {
    if (readOnly) return;
    onChange?.(undefined);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <div className={styles.optionsList}>
        {config.options && config.options.length > 0 ? (
          config.options.map((option) => {
            const isSelected = selectedValue === option.id;

            return (
              <label
                key={option.id}
                className={clsx(
                  styles.optionLabel,
                  "theme-choice-container",
                  isSelected && styles.selected,
                  isSelected && "theme-choice-selected",
                  readOnly && styles.readOnly,
                )}
              >
                <DefaultRadioButton
                  id={`${questionId}-${option.id}`}
                  name={questionId}
                  checked={isSelected}
                  onChange={() => handleOptionChange(option.id)}
                  onUncheck={handleUncheck}
                  readOnly={readOnly}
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
                isOtherSelected && styles.selected,
                isOtherSelected && "theme-choice-selected",
                readOnly && styles.readOnly,
              )}
            >
              <DefaultRadioButton
                id={`${questionId}-other`}
                name={questionId}
                checked={isOtherSelected}
                onChange={() => !readOnly && onChange?.(makeOtherValue(""))}
                onUncheck={handleUncheck}
                readOnly={readOnly}
                size={20}
                color={controlColor}
              />
              <span className={styles.optionText}>
                {config.optionsConfig?.otherLabel || OTHER_DEFAULT_LABEL}
              </span>
            </label>
            {isOtherSelected && (
              <ResponseOtherInput
                id={`${questionId}-other-text`}
                value={getOtherText(selectedValue as string)}
                onChange={(text) => onChange?.(makeOtherValue(text))}
                readOnly={readOnly}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ResponseMultipleChoiceField;
