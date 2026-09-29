import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface EditDisciplineTemplateSidebarProps {
  open: boolean;
  onClose: () => void;
  template: TemplateDiscipline | null;
}
