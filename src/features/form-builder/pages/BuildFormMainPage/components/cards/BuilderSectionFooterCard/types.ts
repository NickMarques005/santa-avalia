import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderSectionFooterCardProps {
  id?: string; // id sortable (section-footer:sectionId)
  sectionId: string;
  sectionNumber: number;
  isLastSection?: boolean;
  themeColor?: FormThemeColor;
  className?: string;
  isDragOverlayComponent?: boolean;
}
