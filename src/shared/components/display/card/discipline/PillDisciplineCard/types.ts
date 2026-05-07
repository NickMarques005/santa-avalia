import { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";

export interface PillDisciplineCardProps {
  discipline: DisciplineItem;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  showIcon?: boolean;
  className?: string;
}