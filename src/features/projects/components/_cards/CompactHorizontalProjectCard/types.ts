import { Project } from "@/features/projects/types/project.types";

export interface CompactHorizontalProjectCardProps {
  project: Project;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}