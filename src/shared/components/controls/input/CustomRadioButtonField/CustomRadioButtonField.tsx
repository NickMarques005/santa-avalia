import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import styles from "./CustomRadioButtonField.module.scss";
import { CustomRadioButtonFieldProps } from "./types";

const CustomRadioButtonField: React.FC<CustomRadioButtonFieldProps> = ({
  label,
  labelClassName,
  containerClassName,
  labelFontSize,
  labelFontWeight,
  labelColor,
  radioPosition = "left",
  gap = "8px",
  ...radioProps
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
        radioPosition === "right" && styles.reverse,
        containerClassName
      )}
      style={{ gap }}
    >
      <DefaultRadioButton {...radioProps} />
      <label
        className={clsx(styles.label, labelClassName)}
        style={labelStyle}
        onClick={() => !radioProps.disabled && radioProps.onChange?.(true)}
      >
        {label}
      </label>
    </div>
  );
};

export default CustomRadioButtonField;