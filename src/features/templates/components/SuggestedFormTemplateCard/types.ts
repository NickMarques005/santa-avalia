import { TemplateCardColor } from "@/shared/constants/component/template-card.colors";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";

export interface SuggestedFormTemplateCardProps {
  template: EditFormTemplateItem;
  color: TemplateCardColor;
  className?: string;
  onSelect?: (template: EditFormTemplateItem) => void;
}
