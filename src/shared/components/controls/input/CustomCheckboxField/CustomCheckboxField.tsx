import React from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import styles from "./CustomCheckboxField.module.scss";
import { CustomCheckboxFieldProps } from "./types";

const CustomCheckboxField: React.FC<CustomCheckboxFieldProps> = ({
  label,
  labelClassName,
  containerClassName,
  labelFontSize,
  labelFontWeight,
  labelColor,
  checkboxPosition = "left",
  gap = "8px",
  ...checkboxProps
}) => {
  const labelStyle: React.CSSProperties = {
    fontSize: labelFontSize,
    fontWeight: labelFontWeight,
    color: labelColor,
  };

  return (
    <div
      className={clsx(
        styles.container,
        checkboxPosition === "right" && styles.reverse,
        containerClassName
      )}
      style={{ gap }}
    >
      <DefaultCheckbox {...checkboxProps} />
      <label
        className={clsx(styles.label, labelClassName)}
        style={labelStyle}
        onClick={() => !checkboxProps.disabled && checkboxProps.onChange?.(!checkboxProps.checked)}
      >
        {label}
      </label>
    </div>
  );
};

export default CustomCheckboxField;