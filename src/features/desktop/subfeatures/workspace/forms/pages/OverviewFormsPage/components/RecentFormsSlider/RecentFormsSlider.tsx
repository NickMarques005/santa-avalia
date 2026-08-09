import React from "react";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider/CustomAnimatedSlider";
import { FormOverviewItem } from "@/features/form/types/form.item.types";
import RecentFormMiniCard from "../RecentFormMiniCard";

interface RecentFormsSliderProps {
  items: FormOverviewItem[];
  loading?: boolean;
  onOpen?: (item: FormOverviewItem) => void;
}

const RecentFormsSlider: React.FC<RecentFormsSliderProps> = ({
  items,
  loading,
  onOpen,
}) => {
  return (
    <CustomAnimatedSlider<FormOverviewItem>
      items={items}
      loading={loading}
      itemWidth={260}
      gap={16}
      showArrows
      renderItem={(item) => <RecentFormMiniCard item={item} onOpen={onOpen} />}
    />
  );
};

export default RecentFormsSlider;
