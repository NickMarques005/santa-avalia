import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface DefaultDisciplineCardProps {
  discipline: Discipline;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}