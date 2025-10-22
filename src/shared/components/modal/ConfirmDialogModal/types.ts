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
  iconSize?: number; // px
  iconColor?: string;
}