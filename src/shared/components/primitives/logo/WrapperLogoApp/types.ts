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
  // Efeito extra ao clicar (ex.: fechar a sidebar); a navegação para a home é do próprio link.
  onClick?: () => void;
  size?: number | string | DefaultComponentSizeDefinitions;
  radius?: string;
  variant?: WrapperLogoVariant;
  className?: string;
  style?: React.CSSProperties;
}