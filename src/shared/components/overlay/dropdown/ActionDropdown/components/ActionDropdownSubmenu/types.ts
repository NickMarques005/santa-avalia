import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface ActionDropdownSubmenuProps<T extends string> {
  ref?: React.RefObject<HTMLDivElement>;
  options: ActionDropdownOption<T>[];
  onSelect: (value: T, metadata?: Record<string, unknown>) => void;
  parentRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
}