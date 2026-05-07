import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { FormSection } from "@/shared/types/features/form/form.types";

export interface BuilderSectionDragOverlayProps {
  section: FormSection;
  totalSections: number;
  themeColor?: FormThemeColor;
}