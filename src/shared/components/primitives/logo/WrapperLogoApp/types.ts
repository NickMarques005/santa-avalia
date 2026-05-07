import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

export type WrapperLogoVariant =
  | "default"
  | "dark"
  | "filled-red"
  | "filled-admin"
  | "outline-black";

export interface WrapperLogoAppProps {
  isLink?: boolean;
  showLabel?: boolean;
  navigateTo?: () => void;
  size?: number | string | DefaultComponentSizeDefinitions;
  radius?: string;
  variant?: WrapperLogoVariant;
  className?: string;
  style?: React.CSSProperties;
}