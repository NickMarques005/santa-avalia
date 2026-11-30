import React, { useState } from "react";
import styles from "./CurrentEventViewPage.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import BasicInfoSection from "./components/GeneralSections/BasicInfoSection";
import PeriodSection from "./components/GeneralSections/PeriodSection";
import LocationSection from "./components/GeneralSections/LocationSection";
import EventStatsSection from "./components/EventStatsSection";
import ProjectsSection from "./components/ProjectsSection";
import EventResourcesSummarySection from "./components/EventResourcesSummarySection";
import { useCurrentEventView } from "@/features/events/subfeatures/view/contexts/CurrentEventViewContext/useCurrentEventView";
import EventMembersSection from "./components/EventMembersSection";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AddUserToEventFloatingPanel from "@/features/events/components/AddUserToEventFloatingPanel";
import type { AppUser } from "@/shared/types/user/user.types";
import { useNavigate } from "react-router-dom";
import {
  buildProjectDetailPath,
  getCompleteResourcePath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/useProfileNavigation";

const CurrentEventViewPage: React.FC = () => {
  const { eventView } = useCurrentEventView();
  const { isTabletLargeDown } = useResponsive();
  const [addToEventTarget, setAddToEventTarget] = useState<AppUser | null>(null);
  const { navigateToViewProfile } = useProfileNavigation();
  const navigate = useNavigate();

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
          onViewAll={() => navigate(getCompleteResourcePath(eventView.id, "PROJECTS"))}
          onOpenProject={(project) =>
            navigate(buildProjectDetailPath(eventView.id, project.id))
          }
        />

        <div className={styles.resourcesMembersGrid}>
          <CustomWrapper>
            <EventResourcesSummarySection
              eventId={eventView.id}
              resources={eventView.resources}
            />
          </CustomWrapper>
          <CustomWrapper>
            <EventMembersSection
              eventId={eventView.id}
              onView={(_id, username) => navigateToViewProfile(username)}
              onAddToEvent={setAddToEventTarget}
            />
          </CustomWrapper>
        </div>
      </div>

      <AddUserToEventFloatingPanel
        user={addToEventTarget}
        onClose={() => setAddToEventTarget(null)}
      />
    </div>
  );
};

export default CurrentEventViewPage;
