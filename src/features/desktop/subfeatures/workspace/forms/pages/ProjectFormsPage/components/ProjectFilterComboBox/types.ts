import { Project } from "@/shared/types/features/project/project.types";

export interface ProjectFilterComboBoxProps {
  projects: Project[];
  selectedProjectIds: string[];
  onChange: (selectedIds: string[]) => void;
  style?: React.CSSProperties;
}