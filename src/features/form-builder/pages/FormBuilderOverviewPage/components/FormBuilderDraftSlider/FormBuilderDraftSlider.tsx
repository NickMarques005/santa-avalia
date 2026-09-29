import React, { useMemo } from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider";
import { FormBuilderDraftItem } from "../../types/form-builder-overview.types";
import FormBuilderDraftCard from "../FormBuilderDraftCard";
import FormBuilderDraftCardSkeleton from "../FormBuilderDraftCardSkeleton";
import styles from "./FormBuilderDraftSlider.module.scss";

const ITEM_WIDTH = 400;
const SKELETON_COUNT = 3;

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
  const loadingComponent = useMemo(
    () => (
      <div className={styles.skeletonRow}>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{ width: ITEM_WIDTH, minWidth: ITEM_WIDTH }}
            className={styles.skeletonItem}
          >
            <FormBuilderDraftCardSkeleton />
          </div>
        ))}
      </div>
    ),
    [],
  );

  return (
    <CustomAnimatedSlider<FormBuilderDraftItem>
      items={drafts}
      loading={loading}
      loadingComponent={loadingComponent}
      itemWidth={ITEM_WIDTH}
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
