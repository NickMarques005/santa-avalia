import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface DisciplineTemplatePickerProps {
  // nomes já presentes na lista de destino — usados pra desabilitar templates
  // que já foram adicionados (evita duplicar por engano).
  existingNames?: string[];
  onAddTemplates: (templates: TemplateDiscipline[]) => void;
  title?: string;
  description?: string;
  className?: string;
  limit?: number;
}
