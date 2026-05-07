import { BuilderNumberConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseNumberFieldProps extends ResponseFieldBaseProps {
  config: BuilderNumberConfig;
}