import { IconType } from "react-icons";
import { DefaultComponentSizeDefinitions } from "./size.types";
import { DefaultBadgeVariant, DefaultComponentVariant, DefaultMetaInfoVariant } from "./variant.types";

/**
 * Props base compartilhadas entre componentes
 */
export interface DefaultComponentProps {
  variant?: DefaultComponentVariant;
  size?: DefaultComponentSizeDefinitions;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export interface DefaultBadgeProps {
  label: string;
  value: string;
  variant?: DefaultBadgeVariant;
}

export interface DefaultMetaInfoProps {
  icon: IconType;
  label: string;
  variant?: DefaultMetaInfoVariant;
}