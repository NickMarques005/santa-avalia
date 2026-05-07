import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { SectionEndAction } from "@/shared/types/features/form/form.types";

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
