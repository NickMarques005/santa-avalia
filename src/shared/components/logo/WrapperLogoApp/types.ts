import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

export type WrapperLogoVariant = "default" | "outline-white" | "outline-black" | "dark";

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