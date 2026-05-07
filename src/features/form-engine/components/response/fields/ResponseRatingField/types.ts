import { BuilderRatingConfig } from "@/features/form-builder/types/builder-config.types";
import { ResponseFieldBaseProps } from "../fields.types";

export interface ResponseRatingFieldProps extends ResponseFieldBaseProps {
  config: BuilderRatingConfig;
}