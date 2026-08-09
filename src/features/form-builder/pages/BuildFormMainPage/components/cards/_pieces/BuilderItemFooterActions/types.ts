import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormContentType } from "@/features/form/types/form-content.types";
import { FormContentFeature } from "@/features/form/types/form-feature.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderItemFooterActionsProps {
  sectionId?: string;
  isQuestion?: boolean;
  itemId: string;
  itemType: FormContentType;
  questionType?: FormQuestionType;
  isCollapsed: boolean;
  showRequiredButton?: boolean;
  isRequired?: boolean;
  availableFeatures?: ActionDropdownOption<FormContentFeature>[];
  activeFeatures?: FormContentFeature[];
  onToggleCollapse: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDuplicate: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDelete: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onToggleRequired?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onToggleFeature?: (feature: FormContentFeature) => void;
  themeColor?: FormThemeColor;
}