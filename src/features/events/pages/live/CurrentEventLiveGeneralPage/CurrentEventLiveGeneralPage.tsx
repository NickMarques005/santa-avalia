import React from "react";
import { TbCalendarEvent } from "react-icons/tb";
import styles from "./CurrentEventLiveGeneralPage.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import {
  useLiveCurrentSession,
  useLiveEventActiveEvaluations,
  useLiveEventActivities,
  useLiveEventPresence,
} from "@/features/events/hooks/live";
import { computeOccurrenceCounts } from "@/features/events/helpers/live/computeOccurrenceCounts";
import { buildEventJourney } from "@/features/events/helpers/live/buildEventJourney";
import LiveEventOccurrenceCalendar from "./components/LiveEventOccurrenceCalendar/LiveEventOccurrenceCalendar";
import LiveStatsOverview from "./components/LiveStatsOverview/LiveStatsOverview";
import LiveCurrentSessionCard from "./components/LiveCurrentSessionCard/LiveCurrentSessionCard";
import LiveActiveEvaluatorsCard from "./components/LiveActiveEvaluatorsCard/LiveActiveEvaluatorsCard";
import LiveUnassignedAlert from "./components/LiveUnassignedAlert/LiveUnassignedAlert";
import LiveRecentActivityCard from "./components/LiveRecentActivityCard/LiveRecentActivityCard";
import LiveEventJourneyCard from "./components/LiveEventJourneyCard/LiveEventJourneyCard";
import LiveEventInfoCard from "./components/LiveEventInfoCard/LiveEventInfoCard";
import LiveEventLocationCard from "./components/LiveEventLocationCard/LiveEventLocationCard";

const CurrentEventLiveGeneralPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { navigateToEventLiveSub } = useEventNavigation();
  const { onlineIds } = useLiveEventPresence(event);
  const {
    currentSession,
    nextOccurrence,
    isLoading: isSessionLoading,
  } = useLiveCurrentSession(event?.id);
  const { activeEvaluations, isLoading: isEvaluatorsLoading } =
    useLiveEventActiveEvaluations(event?.id);
  const { activities, isLoading: isActivitiesLoading } = useLiveEventActivities(
    event?.id,
    { limit: 5 },
  );

  if (!event) return null;

  const occurrenceCounts = computeOccurrenceCounts(
    event.occurrences,
    new Date(),
  );
  const latitude = event.location?.latitude;
  const longitude = event.location?.longitude;
  const hasLocation =
    typeof latitude === "number" && typeof longitude === "number";

  const unassignedProjectNames =
    currentSession?.projects
      .filter((project) => project.unassignedFormAssignmentCount > 0)
      .map((p) => p.projectName) ?? [];

  const resolveUnassigned = event.permissions.canManageResources
    ? () => navigateToEventLiveSub(event.id, "SESSIONS")
    : undefined;

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <LiveStatsOverview event={event} currentSession={currentSession} />

        <SectionGrid className={styles.sessionRow} fullHeight={false} gap="md">
          <SectionGridItem>
            <LiveCurrentSessionCard
              session={currentSession}
              nextOccurrence={nextOccurrence}
              isLoading={isSessionLoading}
            />
          </SectionGridItem>
          <SectionGridItem>
            <LiveActiveEvaluatorsCard
              evaluations={activeEvaluations}
              onlineIds={onlineIds}
              isLoading={isEvaluatorsLoading}
            />
          </SectionGridItem>
        </SectionGrid>

        <LiveUnassignedAlert
          projectNames={unassignedProjectNames}
          onResolve={resolveUnassigned}
        />

        <SectionGrid className={styles.infoRow} fullHeight={false} gap="md">
          <SectionGridItem fullRow={!hasLocation}>
            <LiveEventInfoCard event={event} />
          </SectionGridItem>
          {hasLocation && (
            <SectionGridItem>
              <LiveEventLocationCard
                latitude={latitude}
                longitude={longitude}
              />
            </SectionGridItem>
          )}
        </SectionGrid>

        <SectionGrid className={styles.activityRow} fullHeight={false} gap="md">
          <SectionGridItem>
            <LiveRecentActivityCard
              activities={activities}
              isLoading={isActivitiesLoading}
            />
          </SectionGridItem>
          <SectionGridItem>
            <LiveEventJourneyCard
              steps={buildEventJourney(event)}
              status={event.status}
            />
          </SectionGridItem>
        </SectionGrid>

        {event.period && event.occurrences.length > 0 && (
          <PageSectionCard
            title="Calendário do Evento"
            icon={TbCalendarEvent}
            iconSize={18}
            headerRight={
              <span className={styles.occurrenceCountBadge}>
                {occurrenceCounts.remaining} sessões restantes
              </span>
            }
          >
            <LiveEventOccurrenceCalendar
              occurrences={event.occurrences}
              initialDate={event.effectiveStartAt}
            />
          </PageSectionCard>
        )}
      </div>
    </div>
  );
};

export default CurrentEventLiveGeneralPage;
