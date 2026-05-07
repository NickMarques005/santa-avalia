import { BuilderLongTextConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseLongTextFieldProps extends ResponseFieldBaseProps {
  config: BuilderLongTextConfig;
}