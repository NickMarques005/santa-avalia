import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import type { ReportType } from "@/features/reports/types/report.types";
import type {
  ReportFormatFilterValue,
  ReportOriginFilterValue,
  ReportSortValue,
  ReportTypeFilterValue,
} from "@/features/reports/types/reportList.types";

// Fonte única das opções de filtro/ordenação de relatórios — usadas pela biblioteca, pelo evento
// (Recursos → Relatórios) e pela biblioteca de templates (tipo/formato).
export const reportTypeFilterOptions: SelectDropdownOption<ReportTypeFilterValue>[] = [
  { label: "Todos os tipos", value: "all" },
  ...(Object.keys(TYPE_CONFIG) as ReportType[]).map((type) => ({
    label: TYPE_CONFIG[type].label,
    value: type,
  })),
];

export const reportFormatFilterOptions: SelectDropdownOption<ReportFormatFilterValue>[] = [
  { label: "Todos os formatos", value: "all" },
  { label: "PDF", value: "pdf" },
  { label: "Excel (XLSX)", value: "xlsx" },
  { label: "Word (DOCX)", value: "docx" },
  { label: "CSV", value: "csv" },
];

export const reportOriginFilterOptions: SelectDropdownOption<ReportOriginFilterValue>[] = [
  { label: "Toda origem", value: "all" },
  { label: "Gerado manualmente", value: "manual" },
  { label: "Agendado", value: "scheduled" },
  { label: "Ao encerrar o evento", value: "auto" },
];

const REPORT_SORT_MAP = {
  date_desc: { label: "Mais recentes", value: "date_desc" },
  date_asc: { label: "Mais antigos", value: "date_asc" },
  name_asc: { label: "Nome (A-Z)", value: "name_asc" },
  name_desc: { label: "Nome (Z-A)", value: "name_desc" },
  size_desc: { label: "Maiores arquivos", value: "size_desc" },
  size_asc: { label: "Menores arquivos", value: "size_asc" },
} as const satisfies Record<ReportSortValue, SelectDropdownOption<ReportSortValue>>;

export const reportSorterOptions: SelectDropdownOption<ReportSortValue>[] = Object.values(REPORT_SORT_MAP);

export const reportSortValues = Object.keys(REPORT_SORT_MAP) as ReportSortValue[];

// No sheet mobile a seção já dá o contexto — "Todos os tipos" vira só "Todos".
export const withAllLabel = <T extends string>(options: { value: T; label: string }[]) =>
  options.map((o) => (o.value === "all" ? { ...o, label: "Todos" } : o));
