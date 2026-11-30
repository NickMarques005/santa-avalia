import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderSectionFooterCardProps {
  id?: string; // id sortable (section-footer:sectionId)
  sectionId: string;
  sectionNumber: number;
  isLastSection?: boolean;
  themeColor?: FormThemeColor;
  className?: string;
  isDragOverlayComponent?: boolean;
}
