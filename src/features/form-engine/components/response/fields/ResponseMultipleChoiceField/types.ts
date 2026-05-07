import { BuilderMultipleChoiceConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseMultipleChoiceFieldProps extends ResponseFieldBaseProps {
  config: BuilderMultipleChoiceConfig;
}