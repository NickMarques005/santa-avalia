import { formatDateBR, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { Presentation } from "@/features/presentations/types/presentation.types";

export interface PresentationDetail {
  term: string;
  value: string;
}

// Linhas do painel "Detalhes": datas e o resumo das regras (disciplinas só quando houver).
export const buildPresentationDetails = (presentation: Presentation): PresentationDetail[] => {
  const evaluation = presentation.settings?.evaluation;
  const passingGrade = presentation.settings?.grading?.passingGrade;
  const disciplines = presentation.disciplines ?? [];

  return [
    { term: "Criada em", value: presentation.createdAt ? formatDateBR(presentation.createdAt) : "—" },
    { term: "Última edição", value: presentation.updatedAt ? formatRelativeTimeFromNow(presentation.updatedAt) : "—" },
    { term: "Avaliação", value: evaluation?.mode === "sequential" ? "Um projeto por vez" : "Livre" },
    { term: "Tempo por projeto", value: evaluation?.projectTimerMinutes ? `${evaluation.projectTimerMinutes} min` : "Sem cronômetro" },
    { term: "Nota de corte", value: passingGrade != null ? passingGrade.toLocaleString("pt-BR") : "Sem nota de corte" },
    ...(disciplines.length ? [{ term: "Disciplinas", value: disciplines.map((d) => d.name).join(", ") }] : []),
  ];
};
