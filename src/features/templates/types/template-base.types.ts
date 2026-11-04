import { WithAudit } from "@/shared/types/audit/audit.types";
import { WithLifecycle } from "@/shared/types/lifecycle/lifecycle.types";
import { TemplateDiscipline } from "./template-discipline.types";
import { EditFormTemplateItem } from "./template-form.types";
import { ReportTemplate } from "./template-report.types";

export type TemplateType = "discipline" | "form" | "report";

// personal: só o dono vê/aplica. shared: qualquer usuário vê/aplica (dono
// continua sendo quem criou). global: promovido por admin, destaque na
// biblioteca oficial.
export type TemplateVisibility = "personal" | "shared" | "global";

/**
 * Campos que TODO template precisa, independente do tipo de conteúdo —
 * TemplateDiscipline e FormTemplate estendem esta base (RDN de Templates,
 * seção 3). isArchived/archivedAt/archivedBy vêm de WithLifecycle;
 * createdAt/updatedAt/createdBy/updatedBy vêm de WithAudit.
 */
export interface GeneralTemplateBase {
  id: string;
  templateType: TemplateType;
  ownerId: string;
  visibility: TemplateVisibility;
  // Independente de visibility — quando true, qualquer usuário com acesso de
  // visualização também pode editar o template original (modo colaborativo,
  // desligado por padrão). Sem UI dedicada nesta rodada.
  isEditableByOthers: boolean;
  tags?: string[];
  // Sempre calculado/incrementado no backend na aplicação do template, nunca
  // setado manualmente pelo cliente.
  usageCount: number;
  lastUsedAt?: string | null;
}

export type GeneralTemplate = WithAudit<WithLifecycle<GeneralTemplateBase>>;

// Shape reduzido de preview — usado em contextos de exibição rápida
// (sliders, cards compactos) que não precisam do DTO completo. Baseado no
// item de listagem (com sectionsCount/fieldCount), não no FormTemplate
// completo (que carrega `sections` inteiro, caro demais pra um preview).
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

export type ReportTemplatePreview = Pick<
  ReportTemplate,
  "id" | "title" | "description" | "reportType" | "format" | "visibility" | "usageCount" | "lastUsedAt" | "updatedAt"
>;

export type DisciplineTemplatePreview = Pick<
  TemplateDiscipline,
  "id" | "name" | "description" | "avatarUrl" | "visibility" | "usageCount" | "lastUsedAt"
>;

// Union discriminada de todos os tipos de template navegáveis via cards
// genéricos (RecentlyUsedTemplateCard, futuros grids/listas combinadas).
// Cada variant carrega o item em `data`, então callbacks de click/navegação
// recebem o objeto tipado sem casts.
export type BaseTemplateItem =
  | { type: "form"; data: FormTemplatePreview }
  | { type: "discipline"; data: DisciplineTemplatePreview }
  | { type: "report"; data: ReportTemplatePreview };

export type BaseTemplateItemType = BaseTemplateItem["type"];
