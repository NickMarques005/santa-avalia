import React from "react";
import pageStyles from "../../styles/public-event-page.module.scss";
import EventDescriptionSection from "./components/EventDescriptionSection/EventDescriptionSection";
import EventScheduleSection from "./components/EventScheduleSection/EventScheduleSection";
import EventLocationSection from "./components/EventLocationSection/EventLocationSection";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";

const PublicEventDetailsPage: React.FC = () => {
  const { eventDetails } = usePublicEventDetails();

  if (!eventDetails) return null;

  const { description, period, extension, location } = eventDetails;

  return (
    <div className={pageStyles.pageSectionWrapper}>
      <EventDescriptionSection description={description ?? null} />

      {period && <EventScheduleSection period={period} extension={extension} />}

      {location && <EventLocationSection location={location} />}
    </div>
  );
};

export default PublicEventDetailsPage;
