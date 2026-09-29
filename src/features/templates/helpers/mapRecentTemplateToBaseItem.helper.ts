import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface RawRecentTemplateItem {
  templateType: "form" | "discipline";
  template: FormTemplate | TemplateDiscipline;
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
