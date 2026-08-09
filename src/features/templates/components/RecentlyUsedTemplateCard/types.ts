import { BaseTemplateItem } from "@/features/templates/types/template-base.types";

export interface RecentlyUsedTemplateCardProps {
  item: BaseTemplateItem;
  onOpen?: (item: BaseTemplateItem) => void;
  className?: string;
}
