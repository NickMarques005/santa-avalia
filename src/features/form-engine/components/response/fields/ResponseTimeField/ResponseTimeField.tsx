import React from "react";
import clsx from "clsx";
import styles from "./ResponseTimeField.module.scss";
import { ResponseTimeFieldProps } from "./types";
import StandaloneMuiTimePicker from "@/shared/mui/components/picker/StandaloneMuiTimePicker";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseTimeField: React.FC<ResponseTimeFieldProps> = ({
  config,
  value,
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
  themeColor = "blue",
}) => {
  const accentColor = getThemeColor(themeColor);
  const timeValue = value as string | undefined;

  const handleChange = (newValue: string) => {
    if (readOnly) return;
    onChange?.(newValue);
  };

  return (
    <div
      className={clsx(
        styles.fieldWrapper,
        readOnly && styles.readOnly,
        className,
      )}
    >
      <StandaloneMuiTimePicker
        value={timeValue}
        onChange={handleChange}
        placeholder={config.placeholder || "HH:mm"}
        readOnly={readOnly}
        clearable={!readOnly}
        accentColor={accentColor}
        textFieldSx={{
          // Estilos customizados do MUI
          "& .MuiOutlinedInput-root": {
            borderRadius: "4px",
            fontSize: "14px",

            "& fieldset": {
              borderColor:
                showValidation && validationError ? "#d93025" : "#e0e0e0",
            },

            "&:hover fieldset": {
              borderColor: readOnly
                ? "#e0e0e0"
                : showValidation && validationError
                  ? "#d93025"
                  : "#b0b0b0",
            },

            "&.Mui-focused fieldset": {
              borderColor: readOnly
                ? "#e0e0e0"
                : showValidation && validationError
                  ? "#d93025"
                  : accentColor,
              borderWidth: "1px",
            },

            "&.Mui-disabled": {
              backgroundColor: "#f5f5f5",

              "& fieldset": {
                borderColor: "#e0e0e0",
              },
            },
          },

          "& .MuiInputBase-input": {
            padding: "10px 12px",
            fontSize: "14px",
            color: "#202124",

            "&::placeholder": {
              color: "#9aa0a6",
              opacity: 1,
            },
          },
        }}
        className={clsx(
          styles.muiTimePicker,
          themeColor && `theme-${themeColor}`,
        )}
      />
    </div>
  );
};

export default ResponseTimeField;
