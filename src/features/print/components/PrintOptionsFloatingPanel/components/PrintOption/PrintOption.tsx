import React from "react";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import { PrintOptionProps } from "./types";

const PrintOption: React.FC<PrintOptionProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
}) => {
  return (
    <CustomCheckboxField
      checked={checked}
      onChange={onChange}
      label={label}
      disabled={disabled}
      color="#e81a1a"
      labelFontSize={"0.875rem"}
    />
  );
};

export default PrintOption;