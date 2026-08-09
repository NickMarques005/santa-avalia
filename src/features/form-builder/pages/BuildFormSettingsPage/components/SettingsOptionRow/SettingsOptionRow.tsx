import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState } from "react";
import styles from "./SettingsOptionRow.module.scss";
import { useBuilderSettings } from "@/features/form-builder/contexts/BuilderSettingsContext/useBuilderSettings";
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
  const { getFormSetting, updateFormSetting, formSettings } =
    useBuilderSettings();

  // Estado local para controlar expansão do metaRow (tipo message)
  const [isMessageExpanded, setIsMessageExpanded] = useState(false);
  const [tempMessageValue, setTempMessageValue] = useState<string>("");

  // Verifica se a opção deve ser exibida (dependências)
  const shouldShow = shouldShowOption(option, formSettings);

  if (!shouldShow) {
    return null;
  }

  const value = getFormSetting(option.settingKey);

  // Valor meta para toggle-with-meta
  const metaValue = option.metaSettingKey
    ? getFormSetting(option.metaSettingKey)
    : undefined;

  const handleChange = (newValue: any) => {
    if (disabled) return;
    updateFormSetting(option.settingKey, newValue);
  };

  const handleMetaChange = (newMetaValue: any) => {
    if (disabled || !option.metaSettingKey) return;
    updateFormSetting(option.metaSettingKey, newMetaValue);
  };

  // Handlers para tipo message
  const handleEditClick = () => {
    setTempMessageValue(value || "");
    setIsMessageExpanded(true);
  };

  const handleSaveMessage = () => {
    handleChange(tempMessageValue);
    setIsMessageExpanded(false);
  };

  const handleCancelMessage = () => {
    setTempMessageValue("");
    setIsMessageExpanded(false);
  };

  // Verifica se deve mostrar metaRow
  const shouldShowMetaRow =
    option.controlType === "message"
      ? isMessageExpanded
      : option.controlType === "toggle-with-meta" && Boolean(value);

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
              onEditClick={handleEditClick}
              metaValue={metaValue}
              onMetaChange={handleMetaChange}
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
                  {option.controlType === "message" && (
                    <>
                      <FormInputField
                        id={`${option.id}-message`}
                        type="text"
                        value={tempMessageValue}
                        onChange={(e) => setTempMessageValue(e.target.value)}
                        placeholder="Digite a mensagem de confirmação..."
                        variant="default"
                        theme="form"
                        showTitle={false}
                        maxWidth="100%"
                        wrapperClassName={"theme-input-focus"}
                      />

                      <div className={styles.metaActions}>
                        <Button
                          scheme="neutral"
                          variant="ghost"
                          onClick={handleCancelMessage}
                          size="sm"
                          className="theme-secondary-btn"
                        >
                          Cancelar
                        </Button>

                        <Button
                          scheme="neutral"
                          variant="ghost"
                          onClick={handleSaveMessage}
                          size="sm"
                          className="theme-primary-btn"
                        >
                          Salvar
                        </Button>
                      </div>
                    </>
                  )}

                  {option.controlType === "toggle-with-meta" && (
                    <div className={styles.metaFieldRow}>
                      <span className={styles.metaLabel}>
                        {option.metaLabel}
                      </span>
                      <FormInputField
                        id={`${option.id}-meta`}
                        type="number"
                        value={metaValue ?? option.metaDefaultValue}
                        onChange={(e) =>
                          handleMetaChange(Number(e.target.value))
                        }
                        min={option.metaMin}
                        max={option.metaMax}
                        step={option.metaStep}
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
