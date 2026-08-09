import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { SectionEndAction } from "@/features/form/types/form.types";

export interface BuilderSectionFooterCardProps {
  id?: string; // id sortable (section-footer:sectionId)
  sectionId: string;
  sectionNumber: number;
  endAction?: SectionEndAction;
  isLastSection?: boolean;
  onEndActionChange?: (sectionId: string, type: SectionEndAction) => void;
  themeColor?: FormThemeColor;
  className?: string;
  isDragOverlayComponent?: boolean;
}
