import { BuilderDropdownConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseDropdownFieldProps extends ResponseFieldBaseProps {
  config: BuilderDropdownConfig;
}