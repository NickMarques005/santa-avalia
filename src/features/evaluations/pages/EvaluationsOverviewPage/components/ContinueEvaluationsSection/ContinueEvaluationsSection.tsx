import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ContinueEvaluationCard from "../ContinueEvaluationCard";
import type { ActiveEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

interface ContinueEvaluationsSectionProps {
  items: ActiveEvaluationItem[];
  onResume: (item: ActiveEvaluationItem) => void;
  onViewAll?: () => void;
}

const ContinueEvaluationsSection: React.FC<ContinueEvaluationsSectionProps> = ({
  items,
  onResume,
}) => {
  if (items.length === 0) return null;

  return (
    <ContentSection
      title="Continue de onde parou"
      headerSmallContent={
        <ButtonLink href="#" variant="glass">
          Ver todas
        </ButtonLink>
      }
    >
      <CustomAnimatedSlider<ActiveEvaluationItem>
        items={items}
        itemWidth={240}
        gap={16}
        theme={"light"}
        renderItem={(item) => (
          <ContinueEvaluationCard item={item} onResume={onResume} />
        )}
      />
    </ContentSection>
  );
};

export default ContinueEvaluationsSection;
