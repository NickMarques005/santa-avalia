import type { IconType } from "react-icons";
import {
  FaClipboardList,
  FaFolderOpen,
  FaCalendarDays,
  FaRankingStar,
  FaPersonChalkboard,
} from "react-icons/fa6";
import images from "@/shared/utils/ui/images/images";
import type { ReportType } from "../../../shared/types/report/report.types";

export const REPORT_TYPE_DESCRIPTIONS: Record<ReportType, string> = {
  evaluation: "Relatório individual das avaliações realizadas.",
  project: "Relatório consolidado por projeto.",
  event: "Visão geral do evento, participação e resultados.",
  comparative: "Ranking e comparação entre os projetos.",
  presentation: "Ranking, notas por formulário e participação da apresentação.",
};

export const REPORT_TYPE_FILLED_ICON: Record<ReportType, IconType> = {
  evaluation: FaClipboardList,
  project: FaFolderOpen,
  event: FaCalendarDays,
  comparative: FaRankingStar,
  presentation: FaPersonChalkboard,
};

// Ilustração do card da biblioteca por tipo (sem URL, o card cai no ícone do tipo).
export const REPORT_TYPE_ILLUSTRATION: Record<ReportType, string | undefined> = {
  evaluation: images.report_images.report_type_evaluation_illustration,
  project: images.report_images.report_type_project_illustration,
  event: images.report_images.report_type_event_illustration,
  comparative: images.report_images.report_type_comparative_illustration,
  presentation: images.report_images.report_type_presentation_illustration,
};

// progress/RDN-reports-postevento.md §2 — conteúdo mandatório de cada tipo
// (sempre presente, não toggleável). Só pra informar o usuário do que entra
// mesmo com todas as peças opcionais desligadas.
export const REPORT_TYPE_MANDATORY_CONTENT: Record<ReportType, string> = {
  evaluation: "Projeto e avaliador, nota total e status da avaliação",
  project: "Projeto e membros, nota final consolidada e método de agregação",
  event: "Resumo executivo: projetos, avaliações concluídas e participação",
  comparative: "Tabela ranqueada com nota final, desvio padrão e nº de avaliações",
  presentation: "Resumo: escala, nota de corte, projetos, avaliações enviadas e nota média",
};

// Filtro mínimo obrigatório por tipo (RDN §2): evaluation → evaluationId,
// project → projectId, event → só eventId (nada a escolher), comparative →
// eventId + disciplineId opcional.
export type ReportOriginKind = "evaluation" | "project" | "event" | "discipline";

export interface ReportOriginConfig {
  kind: ReportOriginKind;
  label: string;
  placeholder: string;
  description: string;
  required: boolean;
}

export const REPORT_TYPE_ORIGIN: Record<ReportType, ReportOriginConfig> = {
  evaluation: {
    kind: "evaluation",
    label: "Avaliação específica",
    placeholder: "Selecione uma avaliação",
    description: "Selecione a avaliação que será detalhada no relatório.",
    required: true,
  },
  project: {
    kind: "project",
    label: "Projeto específico",
    placeholder: "Selecione um projeto",
    description: "Selecione o projeto cujo resultado consolidado será exibido.",
    required: true,
  },
  event: {
    kind: "event",
    label: "Evento completo",
    placeholder: "",
    description: "Este relatório cobre o evento inteiro, sem filtro adicional.",
    required: false,
  },
  comparative: {
    kind: "discipline",
    label: "Disciplina",
    placeholder: "Todas as disciplinas",
    description: "Opcional — restrinja o ranking a uma única disciplina.",
    required: false,
  },
  presentation: {
    kind: "discipline",
    label: "Disciplina",
    placeholder: "Todas as disciplinas",
    description: "Opcional — restrinja o relatório a uma única disciplina da apresentação.",
    required: false,
  },
};
