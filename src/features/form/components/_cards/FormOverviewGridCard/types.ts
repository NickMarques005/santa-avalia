import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormOverviewItem } from "@/features/form/types/form.item.types";

export interface FormOverviewGridCardProps {
  item: FormOverviewItem;
  className?: string;
  onOpen?: (item: FormOverviewItem) => void;
  actions?: ActionDropdownOption[];
  onSelectAction?: (value: string) => void;
}