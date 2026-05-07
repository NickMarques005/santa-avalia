import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { ReportFormatType } from "@/shared/types/features/report/report.types";
import { FaFileAlt, FaFileCsv, FaFilePdf } from "react-icons/fa";
import { FaFileExcel } from "react-icons/fa6";

export type ReportFormatDropdownOption = "all" | ReportFormatType;

export const reportFormatDropdownOptions: SelectDropdownOption<ReportFormatDropdownOption>[] =
  [
    {
      value: "all",
      label: "Todos os formatos",
      icon: FaFileAlt,
    },
    {
      value: "pdf",
      label: "PDF",
      icon: FaFilePdf,
    },
    {
      value: "xlsx",
      label: "Excel",
      icon: FaFileExcel,
    },
    {
      value: "csv",
      label: "CSV",
      icon: FaFileCsv,
    },
  ];
