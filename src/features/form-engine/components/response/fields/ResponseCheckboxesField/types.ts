import { BuilderCheckboxConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseCheckboxesFieldProps extends ResponseFieldBaseProps {
  config: BuilderCheckboxConfig;
}