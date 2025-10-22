import { DisciplineCreate } from "@/shared/constants/validations/event/create/layers/disciplineLayerSchema";

export interface EventDisciplineSectionProps {
  fields: DisciplineCreate[];
  append: (discipline: DisciplineCreate | DisciplineCreate[]) => void;
  remove: (tempId: string) => void;
}