import { BaseIconProps } from "@/types/components/icon";

export type GenericButtonVariant = "main" | "no-color" | "default";

export interface GenericButtonProps {
  onClick: () => void;
  label?: string;
  iconLeft?: BaseIconProps;
  iconRight?: BaseIconProps;
  textLabel: string;
  variant?: GenericButtonVariant;
}