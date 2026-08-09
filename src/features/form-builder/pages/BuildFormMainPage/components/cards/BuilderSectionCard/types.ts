import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderSectionCardProps {
  id: string;
  sectionId: string;
  title?: string;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
  theme?: FormThemeColor;
  sectionNumber?: number;
  totalSections?: number;
  showSectionBadge?: boolean;
  contentIds?: string[];
  isDragOverlayComponent?: boolean;
  isCollapsed?: boolean;
}