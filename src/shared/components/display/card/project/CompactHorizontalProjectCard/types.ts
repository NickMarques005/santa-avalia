import { Project } from "@/shared/types/features/project/project.types";

export interface CompactHorizontalProjectCardProps {
  project: Project;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}