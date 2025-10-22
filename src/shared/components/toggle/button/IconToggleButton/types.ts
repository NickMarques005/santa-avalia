import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";
import { DefaultComponentVariant } from "@/shared/types/ui/variant.types";


export interface IconToggleButtonProps {
  icon: string;
  iconSize?: number;
  ariaLabel?: string;
  active?: boolean;
  badge?: number | null;
  onClick?: (ev?: React.MouseEvent) => void;
  color?: string;
  hoverColor?: string;
  activeColor?: string;
  badgeColor?: string;
  className?: string;
  title?: string;
  variant?: DefaultComponentVariant;
  size?: DefaultComponentSizeDefinitions;
  radius?: DefaultRadius;
  style?: React.CSSProperties;
}