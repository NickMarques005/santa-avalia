import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormContentType } from "@/shared/types/features/form/form-content.types";
import { FormContentFeature } from "@/shared/types/features/form/form-feature.types";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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