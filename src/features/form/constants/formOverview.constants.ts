import { FormOverviewItem } from "@/features/form/types/form.item.types";


// Filtro por tipo de formulário — "all" cobre single + event
export type FormTypeFilterValue = "all" | "single" | "event";

export interface FormTypeFilterOption {
  value: FormTypeFilterValue;
  label: string;
}

export const formTypeFilterOptions: FormTypeFilterOption[] = [
  { value: "all", label: "Todos" },
  { value: "single", label: "Individuais" },
  { value: "event", label: "De Projeto" },
];

export const FORM_TYPE_FILTER_VALUES: FormTypeFilterValue[] = ["all", "single", "event"];

// Ordenação da listagem
export type FormOverviewSortValue = "recent" | "oldest" | "most_responses" | "alphabetical";

export interface FormOverviewSortOption {
  value: FormOverviewSortValue;
  label: string;
}

export const formOverviewSorterOptions: FormOverviewSortOption[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "oldest", label: "Mais antigos" },
  { value: "most_responses", label: "Mais respostas" },
  { value: "alphabetical", label: "Ordem alfabética" },
];

export const FORM_SORT_VALUES: FormOverviewSortValue[] = [
  "recent",
  "oldest",
  "most_responses",
  "alphabetical",
];

// Comparadores puros — usados pelo useOverviewFormControls, testáveis isolados
export const FORM_SORT_COMPARATORS: Record<
  FormOverviewSortValue,
  (a: FormOverviewItem, b: FormOverviewItem) => number
> = {
  recent: (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  oldest: (a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
  most_responses: (a, b) => (b.responsesCount ?? 0) - (a.responsesCount ?? 0),
  alphabetical: (a, b) => a.title.localeCompare(b.title, "pt-BR"),
};

// Status label/variant — reaproveitado pelo card e pelos badges
export const FORM_STATUS_LABEL: Record<string, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
};

export const FORM_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  draft: "neutral",
  published: "success",
  archived: "danger",
};