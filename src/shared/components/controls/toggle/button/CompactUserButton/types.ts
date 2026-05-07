import { ThemeMode } from "@/shared/types/theme/theme.types";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

export interface CompactUserButtonProps {
  userName?: string;
  accountImageUri?: string;
  open?: boolean;
  onToggle: () => void;
  size?: number | string | DefaultComponentSizeDefinitions;
  className?: string;
  style?: React.CSSProperties;
  triggerRef?: React.Ref<HTMLButtonElement>;
  isAdmin?: boolean;
  mode?: ThemeMode;
}