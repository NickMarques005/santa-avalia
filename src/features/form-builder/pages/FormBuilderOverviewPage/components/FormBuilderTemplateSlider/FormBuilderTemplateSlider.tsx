import React from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider/CustomAnimatedSlider";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import UsableFormTemplateCard from "@/features/templates/components/UsableFormTemplateCard";

interface FormBuilderTemplateSliderProps {
  templates: EditFormTemplateItem[];
  loading?: boolean;
  onUse: (template: EditFormTemplateItem) => void;
  onOpenPreview?: (template: EditFormTemplateItem) => void;
}

const FormBuilderTemplateSlider: React.FC<FormBuilderTemplateSliderProps> = ({
  templates,
  loading,
  onUse,
  onOpenPreview,
}) => {
  return (
    <CustomAnimatedSlider<EditFormTemplateItem>
      items={templates}
      loading={loading}
      itemWidth={240}
      gap={16}
      theme={"light"}
      showArrows
      renderItem={(template) => (
        <UsableFormTemplateCard
          template={template}
          onUse={onUse}
          onOpenPreview={onOpenPreview}
        />
      )}
    />
  );
};

export default FormBuilderTemplateSlider;
