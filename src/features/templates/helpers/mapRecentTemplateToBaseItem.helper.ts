import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { ReportTemplate } from "@/features/templates/types/template-report.types";

export interface RawRecentTemplateItem {
  templateType: "form" | "discipline" | "report";
  template: FormTemplate | TemplateDiscipline | ReportTemplate;
}

// Mesma leitura defensiva de mapFormTemplateToEditFormTemplateItem.helper.ts
// (sections[].content ou .questions, conforme o formato que o backend
// responder) — FormTemplate completo não carrega sectionsCount/fieldCount
// prontos, só `sections`; TemplateDiscipline já bate com
// DisciplineTemplatePreview campo a campo, sem transformação.
interface LooseFormTemplateSection {
  content?: unknown[];
  questions?: unknown[];
}

function countFormFields(template: FormTemplate): number {
  const sections = (template.sections ?? []) as unknown as LooseFormTemplateSection[];
  return sections.reduce((total, section) => total + (section.content ?? section.questions ?? []).length, 0);
}

// Resposta de GET templates/recent (RawRecentTemplateItem[]) -> BaseTemplateItem[]
// consumido por RecentlyUsedTemplateCard/RecentlyUsedTemplatesSlider.
export function mapRecentTemplateToBaseItem(raw: RawRecentTemplateItem): BaseTemplateItem {
  if (raw.templateType === "form") {
    const template = raw.template as FormTemplate;
    return {
      type: "form",
      data: {
        id: template.id,
        title: template.title,
        description: template.description,
        formSnapshotUrl: template.formSnapshotUrl,
        sectionsCount: template.sections?.length ?? 0,
        fieldCount: countFormFields(template),
        templateAddedBy: undefined,
        usageCount: template.usageCount,
        updatedAt: template.updatedAt,
      },
    };
  }

  if (raw.templateType === "report") {
    const template = raw.template as ReportTemplate;
    return {
      type: "report",
      data: {
        id: template.id,
        title: template.title,
        description: template.description,
        reportType: template.reportType,
        format: template.format,
        visibility: template.visibility,
        usageCount: template.usageCount,
        lastUsedAt: template.lastUsedAt,
        updatedAt: template.updatedAt,
      },
    };
  }

  const template = raw.template as TemplateDiscipline;
  return {
    type: "discipline",
    data: {
      id: template.id,
      name: template.name,
      description: template.description,
      avatarUrl: template.avatarUrl,
      visibility: template.visibility,
      usageCount: template.usageCount,
      lastUsedAt: template.lastUsedAt,
    },
  };
}

export default mapRecentTemplateToBaseItem;
