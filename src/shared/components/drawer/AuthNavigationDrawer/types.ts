import { DrawerVariant } from "../DefaultDrawer/types";

export interface AuthNavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  variant?: DrawerVariant;
  side?: "left" | "right" | "bottom";
  width?: string;
  ariaLabel?: string;
}