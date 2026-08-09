import { CardActionItem } from "@/features/form/components/FormOverviewGridCard/types";
import { ProjectFormItem } from "@/features/form/types/form.item.types";

export interface ProjectFormsGridCardProps {
  form: ProjectFormItem;
  className?: string;
  onOpen?: (form: ProjectFormItem) => void;
  actions?: CardActionItem[];
  onSelectAction?: (value: string) => void;
}