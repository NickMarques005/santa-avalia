export interface MakeFormCopyFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  originalFormTitle?: string;
  onConfirmCopy: (formId: string, copyTitle: string) => void | Promise<void>;
  isLoading?: boolean;
  formId?: string;
}