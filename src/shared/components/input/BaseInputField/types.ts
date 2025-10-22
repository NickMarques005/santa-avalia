import React from "react";

export interface BaseInputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string; // obrigatório para acessibilidade
  iconLeftName?: string;
  iconRightName?: string;
  iconSize?: number;
  iconColor?: string;
  onIconLeftPress?: () => void;
  onIconRightPress?: () => void;
}