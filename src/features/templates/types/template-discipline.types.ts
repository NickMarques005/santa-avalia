import { GeneralTemplate, TemplateVisibility } from "./template-base.types";
import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";
import { DynamicImage } from "@/shared/types/features/image/image.types";

// Não estende Discipline (recurso de evento) — um template é desacoplado de
// qualquer evento, então campos como eventId não fazem sentido aqui. Só
// carrega o conteúdo próprio de disciplina em cima da base compartilhada.
export interface TemplateDiscipline extends GeneralTemplate {
  templateType: "discipline";
  name: string;
  description?: string;
  avatarUrl?: string;
  image?: DynamicImage;
  academicResponsibles?: AcademicResponsible[];
}

export interface CreateTemplateDisciplineDto {
  name: string;
  description?: string;
  avatarUrl?: string;
  academicResponsibles?: AcademicResponsible[];
  tags?: string[];
  // default "personal" no backend se omitido
  visibility?: TemplateVisibility;
}

export interface UpdateTemplateDisciplineDto {
  name?: string;
  description?: string;
  avatarUrl?: string;
  academicResponsibles?: AcademicResponsible[];
  tags?: string[];
  visibility?: TemplateVisibility;
  isEditableByOthers?: boolean;
}
