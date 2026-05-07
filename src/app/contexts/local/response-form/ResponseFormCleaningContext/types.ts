export interface ResponseFormCleaningContextValue {
  // Estado do modal
  isConfirmationOpen: boolean;
  isClearing: boolean;

  // Handlers
  openConfirmation: () => void;
  closeConfirmation: () => void;
  handleClearAllWithConfirmation: () => Promise<void>;
  handleClearAll: () => void;
}

export interface ResponseFormCleaningProviderProps {
  onClear?: () => void;
  onSuccess?: () => void;
  requireConfirmation?: boolean;
  isPreview?: boolean;
  children: React.ReactNode;
}