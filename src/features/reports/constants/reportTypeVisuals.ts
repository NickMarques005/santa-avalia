import type { IconType } from "react-icons";
import {
  FaClipboardCheck,
  FaFolderOpen,
  FaCalendarDays,
  FaRankingStar,
} from "react-icons/fa6";
import type { ReportType } from "../types/report.types";

// Apresentação por tipo de relatório usada pelos pontos de entrada (seção de
// relatórios do pós-evento) e pelo painel de geração — compartilhada pra os
// dois nunca divergirem de texto/ícone. Cor/label ficam em TYPE_CONFIG.
export const REPORT_TYPE_DESCRIPTIONS: Record<ReportType, string> = {
  evaluation: "Relatório individual das avaliações realizadas.",
  project: "Relatório consolidado por projeto.",
  event: "Visão geral do evento, participação e resultados.",
  comparative: "Ranking e comparação entre os projetos.",
};

export const REPORT_TYPE_FILLED_ICON: Record<ReportType, IconType> = {
  evaluation: FaClipboardCheck,
  project: FaFolderOpen,
  event: FaCalendarDays,
  comparative: FaRankingStar,
};

// progress/RDN-reports-postevento.md §2 — conteúdo mandatório de cada tipo
// (sempre presente, não toggleável). Só pra informar o usuário do que entra
// mesmo com todas as peças opcionais desligadas.
export const REPORT_TYPE_MANDATORY_CONTENT: Record<ReportType, string> = {
  evaluation: "Projeto e avaliador, nota total e status da avaliação",
  project: "Projeto e membros, nota final consolidada e método de agregação",
  event: "Resumo executivo: projetos, avaliações concluídas e participação",
  comparative: "Tabela ranqueada com nota final, desvio padrão e nº de avaliações",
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
};
