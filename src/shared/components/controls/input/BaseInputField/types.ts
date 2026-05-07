import React from "react";
import { IconType } from "react-icons";
export type InputFontSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface BaseInputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string; // obrigatório para acessibilidade
  leftIcon?: IconType;
  rightIcon?: IconType;
  iconSize?: number;
  iconColor?: string;
  onLeftIconPress?: () => void;
  onRightIconPress?: () => void;
  fontSize?: InputFontSize;
  inputClassName?: string;
}
