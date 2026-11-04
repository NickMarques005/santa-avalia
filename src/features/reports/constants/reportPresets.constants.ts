import { LuCalendarDays, LuClipboardCheck, LuFolderOpen, LuTable, LuTrophy } from "react-icons/lu";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

// Modelos prontos do app (não são entidades salvas — os do usuário são os templates de relatório,
// ver features/templates). Os ids das peças precisam existir em REPORT_BLOCK_CATALOG do tipo.
export const BUILTIN_REPORT_PRESETS: ReportPreset[] = [
  {
    id: "event-executive-summary",
    title: "Resumo executivo",
    description: "Visão geral do evento com ranking e distribuição das notas.",
    type: "event",
    format: "pdf",
    blocks: ["project_ranking", "score_distribution_chart", "unevaluated_projects", "attention_flag"],
    icon: LuCalendarDays,
  },
  {
    id: "final-ranking",
    title: "Ranking final",
    description: "Classificação dos projetos com destaque para os melhores.",
    type: "comparative",
    format: "pdf",
    blocks: ["top_n_highlight", "attention_flag", "scatter_chart"],
    icon: LuTrophy,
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
    description: "Ranking e alertas de atenção em CSV, para tratar em outra ferramenta.",
    type: "comparative",
    format: "csv",
    blocks: ["top_n_highlight", "attention_flag"],
    icon: LuTable,
  },
];
