import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface DisciplinePillsListProps {
  disciplineTemplates: Discipline[];
  className?: string;
  onClick?: (discipline: Discipline) => void;
  selectedId?: string | null;
  maxVisible?: number | null;
}