import React from "react";
import styles from "./CurrentEventViewPage.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import BasicInfoSection from "./components/GeneralSections/BasicInfoSection";
import PeriodSection from "./components/GeneralSections/PeriodSection";
import LocationSection from "./components/GeneralSections/LocationSection";
import EventStatsSection from "./components/EventStatsSection";
import ProjectsSection from "./components/ProjectsSection";
import EventResourcesSummarySection from "./components/EventResourcesSummarySection";
import { useCurrentEventView } from "@/features/events/contexts/view/CurrentEventViewContext/useCurrentEventView";
import EventMembersSection from "./components/EventMembersSection";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const CurrentEventViewPage: React.FC = () => {
  const { eventView } = useCurrentEventView();
  const { isTabletLargeDown } = useResponsive();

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

        {(hasPeriod || hasLocation) && (
          <SectionGrid
            columns={
              hasPeriodAndLocation && !isTabletLargeDown ? "1fr 1fr" : "1fr"
            }
            gap="lg"
            fullHeight={false}
          >
            {hasPeriod && (
              <SectionGridItem>
                <PeriodSection period={eventView.period!} />
              </SectionGridItem>
            )}
            {hasLocation && (
              <SectionGridItem>
                <LocationSection location={eventView.location!} />
              </SectionGridItem>
            )}
          </SectionGrid>
        )}

        <ProjectsSection
          projects={eventView.resources?.projects.items}
          total={eventView.resources?.projects.total}
          onViewAll={() => {
            console.log("view all projects");
          }}
          onOpenProject={(project) => {
            console.log("open project", project.id);
          }}
        />

        <div className={styles.resourcesMembersGrid}>
          <CustomWrapper>
            <EventResourcesSummarySection
              resources={eventView.resources}
              onViewAll={(type) => {
                console.log("view all resources:", type);
              }}
            />
          </CustomWrapper>
          <CustomWrapper>
            <EventMembersSection
              eventId={eventView.id}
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

export default CurrentEventViewPage;
