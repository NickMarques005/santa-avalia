import { CardActionItem } from "@/features/form/components/_cards/FormOverviewGridCard/types";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

export interface ProjectFormsGridCardProps {
  form: EditFormItem;
  className?: string;
  onOpen?: (form: EditFormItem) => void;
  actions?: CardActionItem[];
  onSelectAction?: (value: string) => void;
}