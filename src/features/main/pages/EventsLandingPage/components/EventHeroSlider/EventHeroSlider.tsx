import React from "react";
import HeroSlider from "@/shared/components/media/slider/HeroSlider/HeroSlider";
import type { HeroSliderRenderContext } from "@/shared/components/media/slider/HeroSlider/types";
import type { EventHeroSliderProps } from "./types";
import EventHeroSliderCard from "./components/EventHeroSliderCard";
import { eventViewPath } from "@/shared/constants/paths/main/publicEventPaths";

const EventHeroSlider: React.FC<EventHeroSliderProps> = ({
  events,
  mascotImageUrl,
  className,
}) => {
  if (events.length === 0) return null;

  return (
    <HeroSlider
      total={events.length}
      mascotImageUrl={mascotImageUrl}
      className={className}
      colorVariant="red"
      getBackgroundUrl={(i) => events[i]?.imageUrl ?? null}
      renderSlide={({ index, position }: HeroSliderRenderContext) => (
        <EventHeroSliderCard
          event={events[index]}
          position={position}
          to={eventViewPath(events[index].name, events[index].id)}
        />
      )}
      autoPlayInterval={8000}
    />
  );
};

export default EventHeroSlider;