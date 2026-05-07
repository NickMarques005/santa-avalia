import { CompactProjectViewItemData } from "@/shared/types/features/project/project.item.types";

export interface ResourceProjectItemProps {
  project: CompactProjectViewItemData;
  onClick?: () => void;
}