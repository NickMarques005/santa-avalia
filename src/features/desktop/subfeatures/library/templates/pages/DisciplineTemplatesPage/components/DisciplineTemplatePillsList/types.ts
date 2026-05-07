import { Discipline } from "@/shared/types/features/discipline/discipline.types";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

export interface DisciplinePillsListProps {
  disciplineTemplates: TemplateDiscipline[];
  className?: string;
  onClick?: (discipline: Discipline) => void;
  selectedId?: string | null;
  maxVisible?: number | null;
}