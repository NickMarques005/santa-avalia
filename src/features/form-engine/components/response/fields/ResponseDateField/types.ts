import { BuilderDateConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseDateFieldProps extends ResponseFieldBaseProps {
  config: BuilderDateConfig;
}