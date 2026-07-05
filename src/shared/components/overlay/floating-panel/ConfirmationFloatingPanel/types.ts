import { ButtonScheme } from "@/shared/types/components/toggle.types";
import { IconType } from "react-icons";

export interface ConfirmationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  icon?: IconType;
  iconSize?: number;
  className?: string;
  scheme?: ButtonScheme;
}
