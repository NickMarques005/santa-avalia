import { BuilderFieldBaseProps } from "@/features/form-builder/types/builder-config.types";
import { FormQuestion } from "@/features/form/types/form-content.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface BuilderCanvasProps {
  themeColor?: FormThemeColor;
}

interface BuilderQuestionFieldPresetArgs {
  question: FormQuestion;
  sectionId: string;
  isSelected: boolean;
}

export interface FieldComponentPresetArgs {
  FieldComponent?: React.ComponentType<BuilderFieldBaseProps<any>>;
  fieldArgs: BuilderQuestionFieldPresetArgs;
}