import { DisciplineCreate } from "@/features/events/constants/disciplineLayerSchema";

export interface EventDisciplineSectionProps {
  fields: DisciplineCreate[];
  append: (discipline: DisciplineCreate | DisciplineCreate[]) => void;
  remove: (tempId: string) => void;
}