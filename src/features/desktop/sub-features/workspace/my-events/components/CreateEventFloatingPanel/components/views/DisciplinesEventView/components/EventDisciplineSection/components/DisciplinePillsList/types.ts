import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface DisciplinePillsListProps {
  disciplines: Discipline[];
  className?: string;
  onRemove?: (d: Discipline) => void;
}