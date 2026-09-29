import { BaseTemplateItem } from "@/features/templates/types/template-base.types";

export interface RecentlyUsedTemplatesSliderProps {
  items: BaseTemplateItem[];
  loading?: boolean;
  onOpen?: (item: BaseTemplateItem) => void;
  onUseInEvent?: (item: BaseTemplateItem) => void;
}
