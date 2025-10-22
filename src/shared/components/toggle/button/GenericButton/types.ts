import { BaseIconProps } from "@/shared/types/components/icon.types";

export type GenericButtonVariant = "default" | "main" | "auth-role";

export type GenericButtonSubVariant =
  | "red"
  | "blue"
  | "red-outline"
  | "blue-outline"
;

export interface GenericButtonProps {
  onClick: () => void;
  label?: string;
  iconLeft?: BaseIconProps;
  iconRight?: BaseIconProps;
  textLabel: string;
  variant?: GenericButtonVariant;
  subVariant?: GenericButtonSubVariant;
  className?: string;
  loading?: boolean;
  showLoader?: boolean;
  loadingText?: string;
  disabled?: boolean;
  width?: string | number;
}