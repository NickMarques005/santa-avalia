import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";
import { DefaultComponentVariant } from "@/shared/types/ui/variant.types";

export interface BaseLinkProps extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
  to?: string;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  children?: React.ReactNode;
  variant?: DefaultComponentVariant | "custom-circular-filled-gray";
  size?: DefaultComponentSizeDefinitions;
  isToggle?: boolean;
  radius?: DefaultRadius;
  className?: string;
  containerClassName?: string;
  as?: "a" | "button" | "link";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconOnly?: boolean;
  iconSize?: number;
  title?: string;
}