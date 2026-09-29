import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface DisciplineTemplateDetailsSidebarProps {
  open: boolean;
  onClose: () => void;
  template: TemplateDiscipline | null;
}
