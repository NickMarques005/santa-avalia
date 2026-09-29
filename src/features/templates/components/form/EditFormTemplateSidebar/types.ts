import { FormTemplate } from "@/features/templates/types/template-form.types";

export interface EditFormTemplateSidebarProps {
  open: boolean;
  onClose: () => void;
  template: FormTemplate | null;
}
