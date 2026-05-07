import { DefaultRadioButtonProps } from "@/shared/components/controls/input/DefaultRadioButton/types";

export interface CustomRadioButtonFieldProps extends DefaultRadioButtonProps {
  label: string;
  labelClassName?: string;
  containerClassName?: string;
  labelFontSize?: string | number;
  labelFontWeight?: string | number;
  labelColor?: string;
  radioPosition?: "left" | "right";
  gap?: string | number;
}