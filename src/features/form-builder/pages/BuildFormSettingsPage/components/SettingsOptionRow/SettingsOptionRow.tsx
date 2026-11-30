import React from "react";
import styles from "./SettingsOptionRow.module.scss";
import { useBuilderSettings } from "@/features/form-builder/contexts/BuilderSettingsContext/useBuilderSettings";
import { useSettingOptionValues } from "./hooks/useSettingOptionValues";
import { SettingsOptionRowProps } from "./types";
import { shouldShowOption } from "@/features/form-builder/constants/formSettings.config";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { motion, AnimatePresence } from "framer-motion";
import SettingsControl from "../SettingControl";

const SettingsOptionRow: React.FC<SettingsOptionRowProps> = ({
  option,
  themeColor = "blue",
  disabled = false,
}) => {
  const { formSettings } = useBuilderSettings();
  const {
    value,
    metaValue,
    metaInput,
    metaError,
    metaMin,
    metaMax,
    metaStep,
    handleChange,
    handleMetaInput,
  } = useSettingOptionValues(option, disabled);

  // Verifica se a opção deve ser exibida (dependências)
  const shouldShow = shouldShowOption(option, formSettings);

  if (!shouldShow) {
    return null;
  }

  const shouldShowMetaRow = option.controlType === "toggle-with-meta" && Boolean(value);

  return (
    <div className={styles.row}>
      <div className={styles.rowContent}>
        <div className={styles.infoMainRow}>
          <div className={styles.info}>
            <h4 className={styles.title}>{option.title}</h4>
            <p className={styles.description}>{option.description}</p>
          </div>

          <div className={styles.control}>
            <SettingsControl
              option={option}
              value={value}
              onChange={handleChange}
              themeColor={themeColor}
              disabled={disabled}
              metaValue={metaValue}
              onMetaChange={(next: unknown) => handleMetaInput(String(next ?? ""))}
            />
          </div>
        </div>

        <AnimatePresence>
          {shouldShowMetaRow && (
            <motion.div
              className={styles.metaRow}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.metaWrapper}>
                <div className={styles.metaContent}>
                  {option.controlType === "toggle-with-meta" && (
                    <div className={styles.metaFieldRow}>
                      <span className={styles.metaLabel}>
                        {option.metaLabel}
                      </span>
                      <FormInputField
                        id={`${option.id}-meta`}
                        type="number"
                        value={metaInput}
                        onChange={(e) => handleMetaInput(e.target.value)}
                        min={metaMin}
                        max={metaMax}
                        step={metaStep}
                        errorMessage={metaError ?? undefined}
                        disabled={disabled}
                        variant="default"
                        theme="form"
                        maxWidth="120px"
                        wrapperClassName={"theme-input-focus"}
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SettingsOptionRow;
