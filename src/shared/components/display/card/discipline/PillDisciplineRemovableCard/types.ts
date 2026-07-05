import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface PillDisciplineRemovableCardProps {
  discipline: Discipline;
  onRemove?: (discipline: Discipline) => void;
  className?: string;
}