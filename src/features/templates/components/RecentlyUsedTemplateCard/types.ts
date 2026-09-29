import { BaseTemplateItem } from "@/features/templates/types/template-base.types";

export interface RecentlyUsedTemplateCardProps {
  item: BaseTemplateItem;
  onOpen?: (item: BaseTemplateItem) => void;
  // Única ação do ActionDropdown do card (RDN de "Usados recentemente") —
  // aplicar o template a um evento sem precisar navegar até os detalhes.
  onUseInEvent?: (item: BaseTemplateItem) => void;
  className?: string;
}
