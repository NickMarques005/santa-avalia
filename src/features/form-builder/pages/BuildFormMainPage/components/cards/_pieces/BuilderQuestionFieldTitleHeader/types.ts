import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { InlineImageData } from "@/shared/types/image/inline-image.types";

export interface QuestionFieldTitleHeaderProps {
  questionId: string;
  questionTitle: string;
  questionType: FormQuestionType;
  description?: string;
  isRequired: boolean;
  isSelected: boolean;
  hasInlineImage?: boolean;
  inlineImage?: InlineImageData;
  onQuestionTitleChange?: (title: string) => void;
  onTypeChange?: (type: FormQuestionType) => void;
  onToggleInlineImage?: () => void;
  className?: string;
  themeColor?: FormThemeColor;
  isCollapsed?: boolean;
  onDescriptionChange?: (value: string) => void;
}