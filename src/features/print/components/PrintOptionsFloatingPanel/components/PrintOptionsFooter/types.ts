export interface PrintOptionsFooterProps {
  onCancel: () => void;
  onPreview: () => void;
  onPrint: () => void;
  canPrint: boolean;
  isLoading: boolean;
  isPrinting: boolean;
}