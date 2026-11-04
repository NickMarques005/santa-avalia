import type { IconType } from "react-icons";
import { LuFileSpreadsheet, LuFileText, LuFileType, LuTable } from "react-icons/lu";
import type { ReportFormatType } from "@/features/reports/types/report.types";

export const REPORT_FORMAT_CONFIG: Record<ReportFormatType, { label: string; icon: IconType }> = {
  pdf: { label: "PDF", icon: LuFileText },
  xlsx: { label: "XLSX", icon: LuFileSpreadsheet },
  docx: { label: "DOCX", icon: LuFileType },
  csv: { label: "CSV", icon: LuTable },
};
