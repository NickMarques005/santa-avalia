import { ResourceKind } from "@/features/events/types/edit/resource/resource-overview.types";

export type ResourceTypeFilterValue = ResourceKind | "all";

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
