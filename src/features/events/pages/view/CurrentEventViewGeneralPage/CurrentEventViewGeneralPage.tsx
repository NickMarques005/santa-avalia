import React from "react";
import styles from "./CurrentEventViewGeneralPage.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import BasicInfoSection from "./components/GeneralSections/BasicInfoSection";
import PeriodSection from "./components/GeneralSections/PeriodSection";
import LocationSection from "./components/GeneralSections/LocationSection";
import EventStatsSection from "./components/EventStatsSection";
import ProjectsSection from "./components/ProjectsSection";
import EventResourcesSummarySection from "./components/EventResourcesSummarySection";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";
import EventMembersSection from "./components/EventMembersSection";

const CurrentEventViewGeneralPage: React.FC = () => {
  const { eventView, members, isMembersLoading } = useCurrentEventView();

  if (!eventView) return null;

  const hasPeriod = !!(
    eventView.period?.startDate || eventView.period?.endDate
  );
  const hasLocation = !!eventView.location?.name;
  const hasPeriodAndLocation = hasPeriod && hasLocation;

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <EventStatsSection eventView={eventView} />

        <CustomWrapper>
          <BasicInfoSection eventView={eventView} />
        </CustomWrapper>

        {hasPeriodAndLocation && (
          <div className={styles.twoColGrid}>
            <CustomWrapper>
              <PeriodSection period={eventView.period!} />
            </CustomWrapper>
            <CustomWrapper>
              <LocationSection location={eventView.location!} />
            </CustomWrapper>
          </div>
        )}

        {hasPeriod && !hasLocation && (
          <CustomWrapper>
            <PeriodSection period={eventView.period!} />
          </CustomWrapper>
        )}

        {hasLocation && !hasPeriod && (
          <CustomWrapper>
            <LocationSection location={eventView.location!} />
          </CustomWrapper>
        )}

        <ProjectsSection
          projects={eventView.resources?.projects.items}
          total={eventView.resources?.projects.total}
        />

        <div className={styles.resourcesMembersGrid}>
          <CustomWrapper>
            <EventResourcesSummarySection resources={eventView.resources} />
          </CustomWrapper>
          <CustomWrapper>
            <EventMembersSection
              members={members}
              isLoading={isMembersLoading}
              onView={(id, username) => {
                console.log("view", id, username);
              }}
              onAddToEvent={(id) => {
                console.log("add to event", id);
              }}
            />
          </CustomWrapper>
        </div>
      </div>
    </div>
  );
};

export default CurrentEventViewGeneralPage;
