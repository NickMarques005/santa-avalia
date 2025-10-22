import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface SelectEventForTasksCardProps {
  events: AcademicEventStructure[];
  selectedEventIds: string[];
  onChangeSelected: (ids: string[]) => void;
  totalTasks: number;
  doneTasks: number;
};