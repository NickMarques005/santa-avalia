import { Project } from "@/shared/types/features/project/project.types";

export type EventProjectsGridProps = {
  projects: Project[] | null;
  initialLoading?: boolean;
  onOpenProject?: (id: string) => void;
};