export interface SignOutConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

export interface SignOutContextType {
  handleLogout: () => void;
  confirmationProps: SignOutConfirmationProps;
}
