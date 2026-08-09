import { ProjectSortType } from "@/features/projects/types/project-controls.types";

export interface AllProjectsControlsProps {
  sortBy: ProjectSortType;
  onSortChange: (value: ProjectSortType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedEventIds: string[];
  onEventFilterChange: (eventIds: string[]) => void;
}