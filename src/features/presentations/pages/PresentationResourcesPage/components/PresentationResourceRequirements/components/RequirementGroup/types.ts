import type { RequirementItem } from "../../types";

export interface RequirementGroupProps {
  title: string;
  items: RequirementItem[];
  onSelect: (targetId: string) => void;
  className?: string;
}
