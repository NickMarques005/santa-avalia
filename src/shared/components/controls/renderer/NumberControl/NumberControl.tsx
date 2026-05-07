import React from "react";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import clsx from "clsx";
import styles from "./NumberControl.module.scss";
import { NumberControlProps } from "./types";

const NumberControl: React.FC<NumberControlProps> = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  min,
  max,
  step,
  helpText,
  placeholder,
  className,
  themeClassName,
}) => {
  return (
    <div className={clsx(styles.fieldGroup, className)}>
      <label htmlFor={id} className={styles.fieldLabel}>
        <span>{label}</span>
      </label>
      <FormInputField
        id={id}
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onBlur={onBlur}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        variant="default"
        theme="form"
        wrapperClassName={themeClassName}
        className={styles.fieldInput}
      />
      {helpText && <p className={styles.fieldHelp}>{helpText}</p>}
    </div>
  );
};

export default NumberControl;
