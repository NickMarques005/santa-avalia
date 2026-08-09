import { Discipline } from "@/features/disciplines/types/discipline.types";

export interface DisciplinePillsListProps {
  disciplines: Discipline[];
  className?: string;
  onRemove?: (d: Discipline) => void;
}