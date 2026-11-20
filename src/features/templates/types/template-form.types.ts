import { GeneralTemplate } from "./template-base.types";
import { FormHeader, FormSection, FormUser } from "@/features/form/types/form.types";
import { FormThemeConfig } from "@/features/form/types/form-theme.types";
import { FormSettings } from "@/features/form/types/form-settings.types";

// Tipo canônico de template de formulário — substitui o antigo FormTemplate
// de features/form/types/form.types.ts (removido, ver comentário lá) e o
// antigo EditFormTemplateItem que não tinha `sections`.
export interface FormTemplate extends GeneralTemplate {
  templateType: "form";
  title: string;
  description?: string;
  sections: FormSection[];
  formSnapshotUrl?: string;
  theme?: FormThemeConfig;
  settings?: FormSettings;
  // Só banner + imagem de referência; título/descrição ficam na raiz.
  header?: Pick<
    FormHeader,
    "bannerUrl" | "bannerImageId" | "imageReferenceUrl" | "imageReferenceImageId"
  > | null;
}

// Item reduzido de listagem (cards/sliders/tabelas) — não carrega o
// `sections` completo, só o necessário pra exibição em lista.
export interface EditFormTemplateItem
  extends Pick<
    FormTemplate,
    | "id"
    | "title"
    | "description"
    | "formSnapshotUrl"
    | "usageCount"
    | "lastUsedAt"
    | "visibility"
    | "createdAt"
    | "updatedAt"
    | "ownerId"
    | "isEditableByOthers"
  > {
  sectionsCount: number;
  fieldCount: number;
  templateAddedBy?: FormUser;
}

export interface CreateFormTemplateDto {
  title: string;
  description?: string;
  sections: FormSection[];
  tags?: string[];
  visibility?: GeneralTemplate["visibility"];
}

export interface UpdateFormTemplateDto {
  title?: string;
  description?: string;
  sections?: FormSection[];
  tags?: string[];
  visibility?: GeneralTemplate["visibility"];
  isEditableByOthers?: boolean;
  formSnapshotUrl?: string | null;
}
