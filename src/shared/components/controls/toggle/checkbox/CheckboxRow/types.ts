export type CheckboxRowVariant = "default" | "admin" | "green" | "white";

export interface CheckboxRowProps {
  id: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  variant?: CheckboxRowVariant;
  disabled?: boolean;
}