import type { PrintDocumentType } from "@/shared/types/print/print.types";
import { IconType } from "react-icons";
import { LuChartBar, LuFile, LuFileText } from "react-icons/lu";

export interface PrintTypeInfo {
  label: string;
  icon: IconType;
  description: string;
  color: string;
  bgColor: string;
}

export const PRINT_TYPE_MAP: Record<PrintDocumentType, PrintTypeInfo> = {
  form: {
    label: "Formulário",
    icon: LuFileText,
    description: "Imprimindo formulário com questões e espaços para respostas",
    color: "#e81a1a",
    bgColor: "#fee8e8"
  },
  report: {
    label: "Relatório",
    icon: LuChartBar,
    description: "Imprimindo relatório com dados e análises",
    color: "#940d2fff",
    bgColor: "#fbccdb"
  },
  document: {
    label: "Documento",
    icon: LuFile,
    description: "Imprimindo documento padrão",
    color: "#6b7280",
    bgColor: "#f3f4f6"
  }
};