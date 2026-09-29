// Avaliação/relatório saíram do filtro — a Visão Geral ainda não busca esses
// dois tipos de verdade (fora de escopo, ver EditOverviewResourcePage.tsx).
export type ResourceTypeFilterValue = "all" | "project" | "discipline" | "form";

export const resourceTypeFilterOptions: {
  value: ResourceTypeFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Todos os tipos" },
  { value: "project", label: "Projeto" },
  { value: "discipline", label: "Disciplina" },
  { value: "form", label: "Form" },
];
