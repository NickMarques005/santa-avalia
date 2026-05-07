import { BuilderEmailConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseEmailFieldProps extends ResponseFieldBaseProps {
  config: BuilderEmailConfig;
}