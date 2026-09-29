import { ReactNode } from "react";

export interface FieldGroupProps {
  label?: ReactNode;
  htmlFor?: string;
  required?: boolean;
  requiredColor?: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
  labelClassName?: string;
  contentClassName?: string;
  /** Espaço acima do grupo, para empilhar como irmão direto de outro bloco sem um wrapper com gap. */
  spacing?: "none" | "sm" | "md";
}
