import React from "react";
import { LuHistory, LuInbox } from "react-icons/lu";
import CustomAnimatedSlider from "@/shared/components/media/slider/CustomAnimatedSlider/CustomAnimatedSlider";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { BaseTemplateItem } from "@/features/templates/types/template-base.types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import RecentlyUsedTemplateCard from "@/features/templates/components/RecentlyUsedTemplateCard/RecentlyUsedTemplateCard";
import { RecentlyUsedTemplatesSliderProps } from "./types";

const RecentlyUsedTemplatesSlider: React.FC<
  RecentlyUsedTemplatesSliderProps
> = ({ items, loading, onOpen, onUseInEvent }) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <ContentSection title="Usados recentemente" groupIcon={LuHistory}>
      <CustomAnimatedSlider<BaseTemplateItem>
        items={items}
        loading={loading}
        itemWidth={260}
        gap={16}
        showArrows
        theme="light"
        emptyComponent={
          <EmptyStateFallback
            size="compact"
            icon={<LuInbox />}
            title="Nenhum template recente"
            description="Templates usados recentemente aparecem aqui."
          />
        }
        renderItem={(item) => (
          <RecentlyUsedTemplateCard
            item={item}
            onOpen={onOpen}
            onUseInEvent={onUseInEvent}
          />
        )}
      />
    </ContentSection>
  );
};

export default RecentlyUsedTemplatesSlider;
