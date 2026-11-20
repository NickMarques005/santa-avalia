import { formatDateBR, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { Presentation } from "@/features/presentations/types/presentation.types";

export interface PresentationDetail {
  term: string;
  value: string;
  // Valor de "não configurado" — sai apagado/itálico.
  empty?: boolean;
}

// Linhas do painel "Detalhes" em dois grupos: datas e regras (disciplinas só quando houver).
export const buildPresentationDetails = (presentation: Presentation) => {
  const evaluation = presentation.settings?.evaluation;
  const passingGrade = presentation.settings?.grading?.passingGrade;
  const disciplines = presentation.disciplines ?? [];

  const dates: PresentationDetail[] = [
    {
      term: "Criada em",
      value: presentation.createdAt ? formatDateBR(presentation.createdAt) : "Sem data",
      empty: !presentation.createdAt,
    },
    {
      term: "Última edição",
      value: presentation.updatedAt ? formatRelativeTimeFromNow(presentation.updatedAt) : "Sem edição",
      empty: !presentation.updatedAt,
    },
  ];

  const rules: PresentationDetail[] = [
    { term: "Avaliação", value: evaluation?.mode === "sequential" ? "Um projeto por vez" : "Livre" },
    {
      term: "Tempo por projeto",
      value: evaluation?.projectTimerMinutes ? `${evaluation.projectTimerMinutes} min` : "Sem cronômetro",
      empty: !evaluation?.projectTimerMinutes,
    },
    {
      term: "Nota de corte",
      value: passingGrade != null ? passingGrade.toLocaleString("pt-BR") : "Sem nota de corte",
      empty: passingGrade == null,
    },
    ...(disciplines.length ? [{ term: "Disciplinas", value: disciplines.map((d) => d.name).join(", ") }] : []),
  ];

  return { dates, rules };
};
