import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import styles from "./ResponseMultipleChoiceField.module.scss";
import { ResponseMultipleChoiceFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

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

  const handleOptionChange = (optionId: string) => {
    if (readOnly) return;
    onChange?.(optionId);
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
      </div>
    </div>
  );
};

export default ResponseMultipleChoiceField;
