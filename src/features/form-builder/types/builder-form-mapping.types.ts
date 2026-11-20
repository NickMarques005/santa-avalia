import { FormSection, FormType } from "@/features/form/types/form.types";
import { FormContent, FormContentType } from "@/features/form/types/form-content.types";

// Tipo estrutural (section ou content)
export type MappedItemStructureType = "section" | "content";

// Item base para importação
interface MappedFormImportableItemBase {
  id: string;
  formId: string;
  index: number;
}

// Item de seção
export interface MappedFormSection extends MappedFormImportableItemBase {
  type: "section";
  sectionId: string;
  data: FormSection;
}

// Item de conteúdo (question, title-description, image)
export interface MappedFormContent extends MappedFormImportableItemBase {
  type: "content";
  contentType: FormContentType; // 'question' | 'title-description' | 'image' | 'video'
  sectionId: string;
  contentId: string;
  data: FormContent;
}

// União dos tipos de itens importáveis
export type MappedFormImportableItem = MappedFormSection | MappedFormContent;

// Type guards
export function isMappedSection(
  item: MappedFormImportableItem
): item is MappedFormSection {
  return item.type === "section";
}

export function isMappedContent(
  item: MappedFormImportableItem
): item is MappedFormContent {
  return item.type === "content";
}

// Formulário mapeado com flat list
export interface FlatMappedForm {
  formId: string;
  formTitle: string;
  formType?: FormType | "template";
  items: MappedFormImportableItem[];
}