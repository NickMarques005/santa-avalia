import { TemplateDiscipline } from "./template-discipline.types";
import { EditFormTemplateItem } from "./template-form.types";

// Shape reduzido de preview — usado em contextos de exibição rápida
// (sliders, cards compactos) que não precisam do DTO completo com
// audit/lifecycle do backend. Se o card precisar de mais campos no
// futuro, adicionar aqui explicitamente (não voltar pro tipo completo).
export type FormTemplatePreview = Pick<
  EditFormTemplateItem,
  | "id"
  | "title"
  | "description"
  | "formSnapshotUrl"
  | "sectionsCount"
  | "fieldCount"
  | "templateAddedBy"
  | "usageCount"
  | "updatedAt"
>;

export type DisciplineTemplatePreview = Pick<
  TemplateDiscipline,
  "id" | "name" | "description" | "avatarUrl" | "isOfficial" | "category" | "usageCount" | "lastUsedAt"
>;

// Union discriminada de todos os tipos de template navegáveis via cards
// genéricos (RecentlyUsedTemplateCard, futuros grids/listas combinadas).
// Cada variant carrega o item em `data`, então callbacks de click/navegação
// recebem o objeto tipado sem casts.
export type BaseTemplateItem =
  | { type: "form"; data: FormTemplatePreview }
  | { type: "discipline"; data: DisciplineTemplatePreview };

export type BaseTemplateItemType = BaseTemplateItem["type"];