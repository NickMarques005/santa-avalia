import React from "react";
import clsx from "clsx";
import styles from "./BuilderEditableDate.module.scss";
import { BuilderEditableDateProps } from "./types";
import customStyles from "../_editable-field.module.scss";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { LuCalendar, LuClock } from "react-icons/lu";

const BuilderEditableDate: React.FC<BuilderEditableDateProps> = ({
  questionId,
  disabled = false,
  className,
}) => {
  // Hook para verificar features ativas
  const { hasFeature } = useFormContentFeature();
  const hasIncludeYear = questionId
    ? hasFeature(questionId, "includeYear")
    : false;
  const hasIncludeTime = questionId
    ? hasFeature(questionId, "includeTime")
    : false;

  const getDatePlaceholder = (): string => {
    if (hasIncludeYear) {
      return "Dia/Mês/Ano";
    }
    return "Dia/Mês";
  };

  const getTimePlaceholder = (): string => {
    return "Hora:Minutos";
  };

  // Preview de visualização
  if (disabled) {
    return (
      <div className={clsx(styles.datePreviewWrapper, className)}>
        <div
          className={clsx(
            customStyles.customNumberConfig,
            customStyles.customConfigEditTextbox,
            customStyles.customInputWithIconWrapper,
            "theme-input-focus",
          )}
        >
          <input
            type="text"
            className={clsx(customStyles.customInputConfig, "withIcon")}
            placeholder={getDatePlaceholder()}
            disabled
          />
          <LuCalendar
            size={18}
            className={customStyles.inputIcon}
            color="currentColor"
          />
        </div>

        {hasIncludeTime && (
          <div
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
              customStyles.customInputWithIconWrapper,
              "theme-input-focus",
              styles.timeInputPreview,
            )}
          >
            <input
              type="text"
              className={clsx(customStyles.customInputConfig, "withIcon")}
              placeholder={getTimePlaceholder()}
              disabled
            />
            <LuClock
              size={18}
              className={customStyles.inputIcon}
              color="currentColor"
            />
          </div>
        )}
      </div>
    );
  }

  // Modo Builder (editável)
  return (
    <div className={clsx(styles.dateBuilder, className)}>
      <div className={styles.previewSection}>
        <span className={styles.sectionLabel}>Visualização:</span>

        <div className={styles.inputsPreview}>
          <div
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
              customStyles.customInputWithIconWrapper,
              "theme-input-focus",
            )}
          >
            <input
              type="text"
              className={clsx(customStyles.customInputConfig, "withIcon")}
              placeholder={getDatePlaceholder()}
              disabled
            />
            <LuCalendar
              size={18}
              className={customStyles.inputIcon}
              color="currentColor"
            />
          </div>

          {hasIncludeTime && (
            <div
              className={clsx(
                customStyles.customNumberConfig,
                customStyles.customConfigEditTextbox,
                customStyles.customInputWithIconWrapper,
                "theme-input-focus",
                styles.timeInputBuilder,
              )}
            >
              <input
                type="text"
                className={clsx(customStyles.customInputConfig, "withIcon")}
                placeholder={getTimePlaceholder()}
                disabled
              />
              <LuClock
                size={18}
                className={customStyles.inputIcon}
                color="currentColor"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuilderEditableDate;
