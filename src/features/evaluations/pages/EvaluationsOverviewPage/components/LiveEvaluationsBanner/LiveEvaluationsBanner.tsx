import React from "react";
import AutoPlaySlider from "@/shared/components/media/slider/AutoPlaySlider";
import LiveEvaluationBannerCard from "../LiveEvaluationBannerCard";
import type { EvaluationOverviewBannerItem } from "@/features/evaluations/types/evaluation.overview.types";

interface LiveEvaluationsBannerProps {
  items: EvaluationOverviewBannerItem[];
  // Eventos em que o usuário tem avaliações abertas (habilita o "Ver pendentes").
  pendingEventIds: ReadonlySet<string>;
  onViewPending: (item: EvaluationOverviewBannerItem) => void;
  onViewEvent: (item: EvaluationOverviewBannerItem) => void;
}

const LiveEvaluationsBanner: React.FC<LiveEvaluationsBannerProps> = ({
  items,
  pendingEventIds,
  onViewPending,
  onViewEvent,
}) => {
  if (items.length === 0) return null;

  return (
    <AutoPlaySlider
      total={items.length}
      controlsPlacement="overlay"
      prevAriaLabel="Evento anterior"
      nextAriaLabel="Próximo evento"
      renderSlide={({ index }) => {
        const item = items[index] ?? items[0];
        return (
          <LiveEvaluationBannerCard
            key={item.eventId}
            item={item}
            canViewPending={pendingEventIds.has(item.eventId)}
            onViewPending={onViewPending}
            onViewEvent={onViewEvent}
          />
        );
      }}
    />
  );
};

export default LiveEvaluationsBanner;
