import { FormTemplate, EditFormTemplateItem } from "@/features/templates/types/template-form.types";

// Shape "solto" de seção pra leitura defensiva — o contrato do frontend
// (FormTemplate.sections: FormSection[], campo `content`) é o correto (ver
// RDN Tarefa 3 Fase B seção 2), mas o backend hoje ainda pode responder no
// formato antigo (`questions`) até a migração de model acontecer. Calcular
// fieldCount olhando os dois evita quebrar a contagem enquanto isso não roda.
interface LooseFormTemplateSection {
  content?: unknown[];
  questions?: unknown[];
}

// Deriva sectionsCount/fieldCount de um FormTemplate completo (com
// `sections`) pro item reduzido usado nos cards de "Templates Sugeridos".
export function mapFormTemplateToEditFormTemplateItem(
  template: FormTemplate,
): EditFormTemplateItem {
  const sections = (template.sections ?? []) as unknown as LooseFormTemplateSection[];

  const fieldCount = sections.reduce(
    (total, section) => total + (section.content ?? section.questions ?? []).length,
    0,
  );

  return {
    id: template.id,
    title: template.title,
    description: template.description,
    formSnapshotUrl: template.formSnapshotUrl,
    usageCount: template.usageCount,
    lastUsedAt: template.lastUsedAt,
    visibility: template.visibility,
    createdAt: template.createdAt,
    updatedAt: template.updatedAt,
    ownerId: template.ownerId,
    isEditableByOthers: template.isEditableByOthers,
    sectionsCount: sections.length,
    fieldCount,
  };
}

export default mapFormTemplateToEditFormTemplateItem;
