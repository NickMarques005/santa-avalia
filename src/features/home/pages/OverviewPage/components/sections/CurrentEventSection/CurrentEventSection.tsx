import React from "react";
import { CurrentEventItem } from "@/shared/types/features/event/event.item.types";
import { CurrentEventSectionProps } from "./types";
import EventSlideCard from "./components/EventSlideCard";
import NoCurrentEventFallbackCard from "./components/NoCurrentEventFallbackCard/NoCurrentEventFallbackCard";
import AutoPlaySlider from "@/shared/components/media/slider/AutoPlaySlider";

const CurrentEventSection: React.FC<CurrentEventSectionProps> = ({
  events,
}) => {
  const currentEvents: CurrentEventItem[] =
    Array.isArray(events) && events.length > 0 ? events : [];

  if (currentEvents.length === 0) {
    return <NoCurrentEventFallbackCard />;
  }

  return (
    <AutoPlaySlider
      total={currentEvents.length}
      variant="default"
      prevAriaLabel="Evento anterior"
      nextAriaLabel="Próximo evento"
      renderSlide={({ index }) => (
        <EventSlideCard
          key={currentEvents[index].id}
          event={currentEvents[index]}
        />
      )}
    />
  );
};

export default CurrentEventSection;
