import { LuCalendarDays, LuClipboardCheck, LuFolderOpen, LuPresentation, LuSheet, LuTable, LuAward } from "react-icons/lu";
import type { ReportContext } from "@/shared/types/report/report.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

// Modelos prontos do app (não são entidades salvas — os do usuário são os templates de relatório,
// ver features/templates). Os ids das peças precisam existir no catálogo do tipo no contexto (GET /reports/catalog).
export const BUILTIN_REPORT_PRESETS: ReportPreset[] = [
  {
    id: "event-executive-summary",
    title: "Resumo executivo",
    description: "Visão geral do evento com notas, premiação e distribuição das notas.",
    type: "event",
    format: "pdf",
    blocks: ["project_grades", "awards", "score_distribution_chart", "unevaluated_projects", "attention_flag"],
    icon: LuCalendarDays,
  },
  {
    id: "final-results",
    title: "Resultado final",
    description: "Premiação, comparação por critério e projetos que pedem atenção.",
    type: "comparative",
    format: "pdf",
    blocks: ["awards", "criteria_comparison", "attention_flag", "scatter_chart"],
    icon: LuAward,
  },
  {
    id: "evaluator-participation",
    title: "Participação dos avaliadores",
    description: "Avaliações designadas × concluídas, em planilha.",
    type: "event",
    format: "xlsx",
    blocks: ["evaluator_participation", "unevaluated_projects"],
    icon: LuClipboardCheck,
  },
  {
    id: "project-results",
    title: "Resultado por projeto",
    description: "Nota consolidada, critérios e feedbacks de um projeto.",
    type: "project",
    format: "pdf",
    blocks: ["per_evaluator_grades", "section_breakdown", "evaluator_feedback", "score_chart"],
    icon: LuFolderOpen,
  },
  {
    id: "raw-data",
    title: "Dados para análise",
    description: "Notas dos projetos e alertas de atenção em CSV, para tratar em outra ferramenta.",
    type: "event",
    format: "csv",
    blocks: ["project_grades", "attention_flag"],
    icon: LuTable,
  },
  {
    id: "presentation-results",
    title: "Resultado da apresentação",
    description: "Notas com situação, premiação, notas por formulário e quem ficou abaixo do corte.",
    context: "presentation",
    type: "presentation",
    format: "pdf",
    blocks: ["project_grades", "awards", "form_grades", "score_distribution_chart", "attention_flag"],
    icon: LuPresentation,
  },
  {
    id: "presentation-spreadsheet",
    title: "Planilha da apresentação",
    description: "Notas por formulário, avaliações e participação, em planilha.",
    context: "presentation",
    type: "presentation",
    format: "xlsx",
    blocks: ["project_grades", "form_grades", "evaluations_list", "evaluator_participation"],
    icon: LuSheet,
  },
];

// Modelos prontos de um contexto (os sem `context` são de evento).
export const builtinReportPresets = (context: ReportContext): ReportPreset[] =>
  BUILTIN_REPORT_PRESETS.filter((preset) => (preset.context ?? "event") === context);
