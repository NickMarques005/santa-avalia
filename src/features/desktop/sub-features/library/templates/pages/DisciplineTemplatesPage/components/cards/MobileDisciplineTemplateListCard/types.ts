import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface MobileDisciplineTemplateListCardProps {
  disciplineTemplate: Discipline;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}