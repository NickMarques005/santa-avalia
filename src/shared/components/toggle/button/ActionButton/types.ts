import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

export type ActionButtonVariant =
  | "action"
  | "action-outline"
  | "admin"
  | "red-accent"
  | "outlined-blue";

export interface ActionButtonProps {
  nameIcon?: string;
  iconSize?: number;
  content?: string;
  onClick: () => void;
  variant?: ActionButtonVariant;
  size?: DefaultComponentSizeDefinitions;
  radius?: DefaultRadius;
  style?: React.CSSProperties;
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  width?: string;
}
