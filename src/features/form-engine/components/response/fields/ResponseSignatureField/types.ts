import { BuilderSignatureConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseSignatureFieldProps extends ResponseFieldBaseProps {
  config: BuilderSignatureConfig;
}