import React from "react";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import clsx from "clsx";
import styles from "./CheckboxControl.module.scss";
import { CheckboxControlProps } from "./types";

const CheckboxControl: React.FC<CheckboxControlProps> = ({
  checked,
  onChange,
  label,
  helpText,
  checkboxColor,
  className,
  themeClassName,
  selectedThemeClassName
}) => {
  return (
    <div className={clsx(styles.checkboxGroup, className)}>
      <CustomCheckboxField
        checked={checked}
        onChange={onChange}
        label={label}
        labelFontSize={"14px"}
        labelFontWeight={500}
        labelColor={"#374151"}
        checkboxPosition={"left"}
        color={checkboxColor}
        gap={"12px"}
        className={clsx(
          themeClassName,
          checked ? selectedThemeClassName : ""
        )}
      />
      {helpText && <p className={styles.fieldHelp}>{helpText}</p>}
    </div>
  );
};

export default CheckboxControl;