import { BuilderShortTextConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseShortTextFieldProps extends ResponseFieldBaseProps {
  config: BuilderShortTextConfig;
}