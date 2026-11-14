import images from "@/shared/utils/ui/images/images";
import type { ReportFormatType } from "@/features/reports/types/report.types";

// Ícone do arquivo por formato (PDF/CSV/XLSX/DOCX).
export const REPORT_FORMAT_IMAGES: Record<ReportFormatType, string> = {
  pdf: images.generic_images.icons.files.pdf.default,
  csv: images.generic_images.icons.files.csv.default,
  xlsx: images.generic_images.icons.files.xlsx.default,
  docx: images.generic_images.icons.files.docx.default,
};

export const REPORT_FORMAT_LABELS: Record<ReportFormatType, string> = {
  pdf: "PDF",
  csv: "CSV",
  xlsx: "XLSX",
  docx: "DOCX",
};
