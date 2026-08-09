import { Discipline } from "@/features/disciplines/types/discipline.types";

export interface PillDisciplineRemovableCardProps {
  discipline: Discipline;
  onRemove?: (discipline: Discipline) => void;
  className?: string;
}