import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { FormSection } from "@/features/form/types/form.types";

export interface BuilderSectionDragOverlayProps {
  section: FormSection;
  totalSections: number;
  themeColor?: FormThemeColor;
}