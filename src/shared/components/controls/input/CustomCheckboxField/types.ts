import { DefaultCheckboxProps } from "@/shared/components/controls/input/DefaultCheckbox/types";

export interface CustomCheckboxFieldProps extends DefaultCheckboxProps {
  label: string;
  labelClassName?: string;
  containerClassName?: string;
  labelFontSize?: string | number;
  labelFontWeight?: string | number;
  labelColor?: string;
  checkboxPosition?: "left" | "right";
  gap?: string | number;
}