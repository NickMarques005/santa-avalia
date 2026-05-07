import { BuilderCheckboxGridConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseGridCheckboxFieldProps extends ResponseFieldBaseProps {
  config: BuilderCheckboxGridConfig;
}