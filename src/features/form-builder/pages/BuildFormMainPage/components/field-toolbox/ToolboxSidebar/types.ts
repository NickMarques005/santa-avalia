import { FormQuestionType } from "@/shared/types/form/form-question-config.types";

export interface FieldToolItem {
  type: FormQuestionType;
  label: string;
  description?: string;
  icon: React.ReactNode;
  category: "text" | "choice" | "advanced" | "evaluation";
}

export interface ToolboxSidebarProps {
    collapsed: boolean;
    onToggleCollapse: () => void;
    onClose?: () => void;
}