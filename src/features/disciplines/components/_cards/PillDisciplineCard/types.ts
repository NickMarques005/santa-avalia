import { DisciplineItem } from "@/features/disciplines/types/discipline.types";

export interface PillDisciplineCardProps {
  discipline: DisciplineItem;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  showIcon?: boolean;
  className?: string;
}