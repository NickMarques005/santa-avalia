import type { IconType } from "react-icons";
import { FaFileCsv, FaFilePdf, FaFileWord } from "react-icons/fa";
import { FaFileExcel } from "react-icons/fa6";
import {
  LuActivity,
  LuSheet,
  LuTimer,
  LuArrowLeftRight,
  LuBookOpen,
  LuChartBarBig,
  LuChartColumn,
  LuChartScatter,
  LuFlag,
  LuLayers,
  LuClipboardList,
  LuListChecks,
  LuMedal,
  LuMessageSquareText,
  LuScale,
  LuTrophy,
  LuTriangleAlert,
  LuUserCheck,
  LuUsers,
  LuFileX,
} from "react-icons/lu";
import type { ReportFormatType } from "@/features/reports/types/report.types";

// Cor padrão da aparência — usada quando o evento não define
// `reports.appearance.primaryColor`. Só pinta a prévia e o seletor: o request
// só leva a cor se o usuário sobrescrever (RDN §7).
export const DEFAULT_REPORT_PRIMARY_COLOR = "#E22828";

export interface ReportFormatOption {
  value: ReportFormatType;
  label: string;
  icon: IconType;
  iconColor: string;
}

export const REPORT_FORMAT_OPTIONS: ReportFormatOption[] = [
  { value: "pdf", label: "PDF", icon: FaFilePdf, iconColor: "#c62828" },
  { value: "docx", label: "Word", icon: FaFileWord, iconColor: "#2b579a" },
  { value: "xlsx", label: "XLSX", icon: FaFileExcel, iconColor: "#1e8e3e" },
  { value: "csv", label: "CSV", icon: FaFileCsv, iconColor: "#1a73e8" },
];

export const REPORT_FORMAT_DESCRIPTIONS: Record<ReportFormatType, string> = {
  pdf: "Ideal para imprimir, arquivar e compartilhar formalmente.",
  xlsx: "Ideal para analisar as notas no Excel — os números vêm como números, prontos para filtrar e somar.",
  docx: "Ideal para editar no Word, montar atas e anexar a documentos formais.",
  csv: "Dado bruto para integrar com outros sistemas — sem gráficos nem aparência.",
};

// Ícone de cada peça do catálogo (GET /reports/catalog). Ids compartilhados
// entre tipos (section_breakdown, evaluator_feedback, attention_flag) têm um
// ícone só, mesma regra do catálogo.
export const REPORT_BLOCK_ICON: Record<string, IconType> = {
  answers_breakdown: LuListChecks,
  section_breakdown: LuLayers,
  form_average_comparison: LuScale,
  evaluator_feedback: LuMessageSquareText,
  per_evaluator_grades: LuUsers,
  evaluations_detail: LuClipboardList,
  evaluations_list: LuClipboardList,
  criteria_comparison: LuLayers,
  std_deviation: LuActivity,
  outliers: LuTriangleAlert,
  event_average_comparison: LuArrowLeftRight,
  presentation_average_comparison: LuArrowLeftRight,
  form_grades: LuSheet,
  evaluation_time: LuTimer,
  attention_flag: LuFlag,
  score_chart: LuChartColumn,
  project_ranking: LuTrophy,
  score_distribution_chart: LuChartBarBig,
  evaluator_participation: LuUserCheck,
  unevaluated_projects: LuFileX,
  discipline_breakdown: LuBookOpen,
  top_n_highlight: LuMedal,
  scatter_chart: LuChartScatter,
};
