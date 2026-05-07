import { BuilderFieldBaseProps } from "@/features/form-builder/types/builder-config.types";
import { FormQuestion } from "@/shared/types/features/form/form-content.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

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