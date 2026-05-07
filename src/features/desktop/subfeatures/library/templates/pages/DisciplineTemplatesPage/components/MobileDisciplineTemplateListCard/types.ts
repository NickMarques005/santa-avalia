import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

export interface MobileDisciplineTemplateListCardProps {
  disciplineTemplate: TemplateDiscipline;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}