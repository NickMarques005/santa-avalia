import { BuilderFileConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseFileUploadFieldProps extends ResponseFieldBaseProps {
  config: BuilderFileConfig;
}