import { CompactProjectViewItemData } from "@/features/projects/types/project.item.types";

export interface ResourceProjectItemProps {
  project: CompactProjectViewItemData;
  onClick?: () => void;
}