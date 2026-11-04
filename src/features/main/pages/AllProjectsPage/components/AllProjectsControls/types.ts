import { ProjectSortType } from "@/features/projects/types/project-controls.types";

export interface AllProjectsControlsProps {
  sortBy: ProjectSortType;
  onSortChange: (value: ProjectSortType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  /** Slugs dos eventos filtrados (vão como `events` da API). */
  selectedEventSlugs: string[];
  onEventFilterChange: (eventSlugs: string[]) => void;
  /** Nome da disciplina filtrada (ausente = sem filtro de disciplina). */
  disciplineLabel?: string;
  onDisciplineClear: () => void;
}
