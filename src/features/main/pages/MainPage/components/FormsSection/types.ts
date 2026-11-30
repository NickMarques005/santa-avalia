import { FormFeatureId } from "../../constants/previewSlots";

export interface FormFeature {
  id: FormFeatureId;
  title: string;
  description: string;
}

export interface FormsSectionProps {
  id?: string;
}
