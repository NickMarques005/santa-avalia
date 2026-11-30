import React from "react";
import HeroSlider from "@/shared/components/media/slider/HeroSlider/HeroSlider";
import type { HeroSliderRenderContext } from "@/shared/components/media/slider/HeroSlider/types";
import type { EventHeroSliderProps } from "./types";
import EventHeroSliderCard from "./components/EventHeroSliderCard";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import AmbientGlowBackdrop from "@/shared/components/primitives/background/AmbientGlowBackdrop";
import HorizonShader from "@/shared/components/primitives/background/HorizonShader";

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
      background={<AmbientGlowBackdrop />}
      horizon={<HorizonShader />}
      renderSlide={({ index, position }: HeroSliderRenderContext) => (
        <EventHeroSliderCard
          event={events[index]}
          position={position}
          to={eventViewPath(events[index].slug)}
        />
      )}
      autoPlayInterval={8000}
    />
  );
};

export default EventHeroSlider;