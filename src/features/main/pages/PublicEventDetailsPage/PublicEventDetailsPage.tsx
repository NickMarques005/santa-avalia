import React from "react";
import pageStyles from "../../styles/public-event-page.module.scss";
import EventDescriptionSection from "./components/EventDescriptionSection/EventDescriptionSection";
import EventScheduleSection from "./components/EventScheduleSection/EventScheduleSection";
import EventLocationSection from "./components/EventLocationSection/EventLocationSection";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import images from "@/shared/utils/ui/images/images";

const PublicEventDetailsPage: React.FC = () => {
  const { eventDetails } = usePublicEventDetails();

  if (!eventDetails) return null;

  const { description, imageUrl, name, period, extension, location } = eventDetails;

  return (
    <div className={pageStyles.pageSectionWrapper}>
      <EventDescriptionSection
        description={description ?? null}
        imageUrl={imageUrl ?? null}
        name={name}
        fallbackIllustrationSrc={images.event_images.illustrations.public_event_illustration}
      />

      {period && <EventScheduleSection period={period} extension={extension} />}

      {location && <EventLocationSection location={location} />}
    </div>
  );
};

export default PublicEventDetailsPage;
