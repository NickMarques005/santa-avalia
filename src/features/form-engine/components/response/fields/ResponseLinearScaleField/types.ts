import { BuilderLinearScaleConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseLinearScaleFieldProps extends ResponseFieldBaseProps {
  config: BuilderLinearScaleConfig;
}