import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormContentType } from "@/features/form/types/form-content.types";
import { FormContentFeature } from "@/features/form/types/form-feature.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderContentItemBaseCardProps<
  TFeature extends FormContentFeature = FormContentFeature
> {
  id: string; // DnD ID
  itemId: string;
  sectionId: string;
  itemType: FormContentType;
  questionType?: FormQuestionType;
  isSelected: boolean;
  isEditSelected?: boolean;
  onEditSelect?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  onSelect?: () => void;
  onClearSelection?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  availableFeatures?: ActionDropdownOption<TFeature>[];
  activeFeatures?: TFeature[];
  onToggleFeature?: (feature: TFeature) => void;
  showRequiredButton?: boolean;
  isRequired?: boolean;
  onToggleRequired?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  themeColor?: FormThemeColor;
  className?: string;
  isDragOverlayComponent?: boolean;
  "data-builder-item-id"?: string;
  "data-builder-item-type"?: string;
}
