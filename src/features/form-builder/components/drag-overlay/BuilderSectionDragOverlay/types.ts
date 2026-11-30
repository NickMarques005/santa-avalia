import { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { FormSection } from "@/shared/types/form/form.types";

export interface BuilderSectionDragOverlayProps {
  section: FormSection;
  totalSections: number;
  themeColor?: FormThemeColor;
}