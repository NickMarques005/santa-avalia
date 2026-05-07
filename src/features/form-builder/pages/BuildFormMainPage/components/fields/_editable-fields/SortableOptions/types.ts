import { OptionItem } from "@/shared/types/components/base-fields.types";

export interface SortableOptionsProps {
  options: OptionItem[];
  onReorder: (newOptions: OptionItem[]) => void;
  children: React.ReactNode;
}