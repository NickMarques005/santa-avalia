import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface BuilderQuestionCardProps {
  id: string;
  sectionId: string;
  questionId: string;
  questionType: FormQuestionType;
  isSelected: boolean;
  isEditSelected: boolean;
  isRequired?: boolean;
  children: React.ReactNode;
  onSelect?: () => void;
  onEditSelect?: (e: React.MouseEvent<Element, MouseEvent>) => void;
  onClearSelection?: () => void;
  themeColor?: FormThemeColor;
  className?: string;
  isDragOverlayComponent?: boolean;
  "data-builder-item-id"?: string;
  "data-builder-item-type"?: string;
}
