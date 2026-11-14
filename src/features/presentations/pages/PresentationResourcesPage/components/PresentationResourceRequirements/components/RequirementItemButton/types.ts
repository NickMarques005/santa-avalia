import type { RequirementItem } from "../../types";

export interface RequirementItemButtonProps {
  item: RequirementItem;
  onSelect: (targetId: string) => void;
}
