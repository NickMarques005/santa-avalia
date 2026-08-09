import React from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider";
import { FormBuilderDraftItem } from "../../types/form-builder-overview.types";
import FormBuilderDraftCard from "../FormBuilderDraftCard";


interface FormBuilderDraftSliderProps {
  drafts: FormBuilderDraftItem[];
  loading?: boolean;
  onContinue: (draft: FormBuilderDraftItem) => void;
}

const FormBuilderDraftSlider: React.FC<FormBuilderDraftSliderProps> = ({
  drafts,
  loading,
  onContinue,
}) => {
  return (
    <CustomAnimatedSlider<FormBuilderDraftItem>
      items={drafts}
      loading={loading}
      itemWidth={400}
      gap={16}
      showArrows
      renderItem={(draft) => (
        <FormBuilderDraftCard draft={draft} onContinue={onContinue} />
      )}
      theme={"light"}
    />
  );
};

export default FormBuilderDraftSlider;
