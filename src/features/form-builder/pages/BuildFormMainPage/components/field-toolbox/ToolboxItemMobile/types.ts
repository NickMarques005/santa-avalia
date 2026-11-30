import type { IconType } from "react-icons";
import { FormQuestionType } from "@/shared/types/form/form-question-config.types";
export interface ToolboxItemMobileProps {
  type: FormQuestionType;
  label: string;
  icon: IconType;
  onAdd: () => void;
}