import React, { useState } from "react";
import clsx from "clsx";
import styles from "./BuilderEditableTime.module.scss";
import { BuilderEditableTimeProps } from "./types";
import customStyles from "../_editable-field.module.scss";
import { LuClock } from "react-icons/lu";

const BuilderEditableTime: React.FC<BuilderEditableTimeProps> = ({
  placeholder = "HH:mm",
  onPlaceholderChange,
  disabled = false,
  className,
  theme = "blue",
}) => {
  const [isEditingPlaceholder, setIsEditingPlaceholder] = useState(false);
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder);

  const handlePlaceholderBlur = () => {
    setIsEditingPlaceholder(false);
    if (localPlaceholder !== placeholder) {
      onPlaceholderChange?.(localPlaceholder);
    }
  };

  // Preview de visualização
  const TimePreviewContent = () => (
    <div
      className={clsx(
        customStyles.customNumberConfig,
        customStyles.customConfigEditTextbox,
        customStyles.customInputWithIconWrapper,
        customStyles.themeInputConfig,
        theme && customStyles[`theme-${theme}`],
      )}
    >
      <input
        type="time"
        className={clsx(customStyles.customInputConfig, "withIcon")}
        placeholder={placeholder}
        disabled
      />
      <LuClock
        size={18}
        className={customStyles.inputIcon}
        color="currentColor"
      />
    </div>
  );

  if (disabled) {
    return (
      <div className={clsx(styles.timePreviewWrapper, className)}>
        <TimePreviewContent />
      </div>
    );
  }

  // Modo Builder
  return (
    <div className={clsx(styles.timeBuilder, className)}>
      <div className={styles.placeholderSection}>
        <span className={styles.sectionLabel}>Placeholder:</span>

        {!isEditingPlaceholder ? (
          <div
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
              customStyles.customInputWithIconWrapper,
              customStyles.themeInputConfig,
              theme && customStyles[`theme-${theme}`],
            )}
          >
            <input
              type="text"
              className={clsx(customStyles.customInputConfig, "withIcon")}
              value={localPlaceholder}
              onChange={(e) => setLocalPlaceholder(e.target.value)}
              onBlur={handlePlaceholderBlur}
              onKeyDown={(e) => {
                if (e.key === "Enter") handlePlaceholderBlur();
                if (e.key === "Escape") {
                  setLocalPlaceholder(placeholder);
                  setIsEditingPlaceholder(false);
                }
              }}
              placeholder="Digite o placeholder (ex: HH:mm)"
              autoFocus
            />
            <LuClock
              size={18}
              className={clsx(customStyles.inputIcon, "editing")}
              color="currentColor"
            />
          </div>
        ) : (
          <div
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigDisplayTextbox,
              customStyles.customInputWithIconWrapper,
            )}
            onClick={() => setIsEditingPlaceholder(true)}
          >
            <span className={customStyles.displayText}>{placeholder}</span>
            <LuClock
              size={18}
              className={customStyles.inputIcon}
              color="currentColor"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BuilderEditableTime;
