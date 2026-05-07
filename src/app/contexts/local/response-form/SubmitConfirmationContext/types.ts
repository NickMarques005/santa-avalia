export interface SubmitConfirmationProviderProps {
  isEnabled: boolean;
  children: React.ReactNode;
}

export interface SubmitConfirmationContextValue {
  isEnabled: boolean;
  isModalOpen: boolean;
  openConfirmation: () => void;
  closeConfirmation: () => void;
  confirm: () => void;
}