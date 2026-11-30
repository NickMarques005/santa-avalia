import type { ResourceKind } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export type ResourceTypeFilterValue = "all" | ResourceKind;

export const resourceTypeFilterOptions: {
  value: ResourceTypeFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Todos os tipos" },
  { value: "project", label: "Projeto" },
  { value: "discipline", label: "Disciplina" },
  { value: "form", label: "Form" },
  { value: "evaluation", label: "Avaliação" },
  { value: "report", label: "Relatório" },
];

// Avaliações e relatórios só existem na Visão Geral de quem pode geri-los (o backend nem os devolve aos demais) —
// a opção só aparece quando o resumo do evento traz algum deles.
export const getResourceTypeFilterOptions = (presentKinds: ResourceKind[]) =>
  resourceTypeFilterOptions.filter(
    (option) =>
      (option.value !== "evaluation" && option.value !== "report") || presentKinds.includes(option.value),
  );
