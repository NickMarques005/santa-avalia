import { DefaultRadius } from "@/shared/types/ui/radius.types";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";
import { DefaultComponentVariant } from "@/shared/types/ui/variant.types";

export interface SecondaryButtonProps {
  onClick?: () => void;
  text?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  showLoader?: boolean;
  loaderComponent?: React.ReactNode;
  iconLeftName?: string;
  iconRightName?: string;
  iconLeftSize?: number;
  iconRightSize?: number;
  className?: string;
  style?: React.CSSProperties;
  variant?: DefaultComponentVariant;
  size?: DefaultComponentSizeDefinitions;
  radius?: DefaultRadius;
  width?: string | number;
  autoIconPadding?: boolean;
}