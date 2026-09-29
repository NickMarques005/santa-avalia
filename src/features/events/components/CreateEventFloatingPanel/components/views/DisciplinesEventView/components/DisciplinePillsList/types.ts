import { DisciplineItem } from "@/features/disciplines/types/discipline.types";

export interface DisciplinePillsListProps {
  disciplines: DisciplineItem[];
  className?: string;
  onRemove?: (d: DisciplineItem) => void;
}