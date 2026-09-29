import React, { useMemo } from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider/CustomAnimatedSlider";
import SkeletonImageCard from "@/shared/components/feedback/skeleton/card/SkeletonImageCard";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import UsableFormTemplateCard from "@/features/templates/components/UsableFormTemplateCard";
import styles from "./FormBuilderTemplateSlider.module.scss";

const ITEM_WIDTH = 240;
const SKELETON_COUNT = 5;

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
  const loadingComponent = useMemo(
    () => (
      <div className={styles.skeletonRow}>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{ width: ITEM_WIDTH, minWidth: ITEM_WIDTH }}
            className={styles.skeletonItem}
          >
            <SkeletonImageCard orientation="vertical" imageSize={108} lines={2} />
          </div>
        ))}
      </div>
    ),
    [],
  );

  return (
    <CustomAnimatedSlider<EditFormTemplateItem>
      items={templates}
      loading={loading}
      loadingComponent={loadingComponent}
      itemWidth={ITEM_WIDTH}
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
