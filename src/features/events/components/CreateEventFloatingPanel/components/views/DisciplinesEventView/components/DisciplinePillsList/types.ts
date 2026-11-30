import { DisciplineItem } from "@/shared/types/discipline/discipline.types";

export interface DisciplinePillsListProps {
  disciplines: DisciplineItem[];
  className?: string;
  onRemove?: (d: DisciplineItem) => void;
}