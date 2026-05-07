import { ModalSize } from "../BaseModal/types";

export interface IconProps {
  size?: number;
  color?: string;
}

export interface ConfirmDialogModalProps {
  titleMessage?: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  onCancel: () => void;
  onConfirm: () => void;
  icon?: React.ReactElement<IconProps> | React.ReactNode;
  iconSize?: number;
  iconColor?: string;
  confirmVariant?: "default" | "danger" | "success";
  size?: ModalSize;
  isLoading?: boolean;
  danger?: boolean;
}