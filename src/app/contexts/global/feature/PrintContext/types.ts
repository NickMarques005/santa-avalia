import { FormPrintOptions } from "@/shared/types/features/form/form-print.types";
import { PrintDocumentType, PrintState, PrintStatus } from "@/shared/types/print/print.types";
import { ReactNode } from "react";

export interface PrintContextValue {
  // Estado
  state: PrintState;

  // Opções (específicas por tipo)
  formOptions: FormPrintOptions;

  // Ações do painel
  openPrintOptionsPanel: (type: PrintDocumentType) => void;
  closePrintOptionsPanel: () => void;

  // Atualizar opções
  updateFormOptions: (options: Partial<FormPrintOptions>) => void;
  resetFormOptions: () => void;

  // Controle de status
  setStatus: (status: PrintStatus) => void;
  setError: (error: Error | null) => void;
  resetState: () => void;
}

export interface PrintProviderProps {
  children: ReactNode;
}
