import { PrintDocumentType } from "@/shared/types/print/print.types";

export interface PrintOptionsHeaderProps {
  documentType: PrintDocumentType;
  onClose: () => void;
  closeDisabled: boolean;

}