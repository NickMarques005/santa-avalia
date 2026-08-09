import { DrawerVariant } from "@/shared/components/overlay/drawer/DefaultDrawer/types";

export interface DefaultBottomSheetProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  ariaLabel?: string;
  variant?: DrawerVariant;
  title?: string;
  maxHeightVh?: number;
  roundedSize?: string;
  headerClassName?: string;
  contentClassName?: string;
}
