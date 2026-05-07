import { BuilderMultipleChoiceGridConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseGridMultipleFieldProps extends ResponseFieldBaseProps {
  config: BuilderMultipleChoiceGridConfig;
}