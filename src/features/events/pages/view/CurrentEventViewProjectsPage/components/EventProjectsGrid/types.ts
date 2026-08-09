import { Project } from "@/features/projects/types/project.types";

export type EventProjectsGridProps = {
  projects: Project[] | null;
  initialLoading?: boolean;
  onOpenProject?: (id: string) => void;
};