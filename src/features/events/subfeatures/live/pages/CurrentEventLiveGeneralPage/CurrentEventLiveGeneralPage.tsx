import React from "react";
import { TbCalendarEvent } from "react-icons/tb";
import styles from "./CurrentEventLiveGeneralPage.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import {
  useLiveCurrentSession,
  useLiveEventActiveEvaluations,
  useLiveEventActivities,
  useLiveEventPresence,
} from "@/features/events/subfeatures/live/hooks";
import {
  getScheduledEndAt,
  isEventEndExtended,
} from "@/features/events/helpers/getScheduledEndAt.helper";
import LiveEventOccurrenceCalendar from "./components/LiveEventOccurrenceCalendar/LiveEventOccurrenceCalendar";
import LiveStatsOverview from "./components/LiveStatsOverview/LiveStatsOverview";
import LiveCurrentSessionCard from "./components/LiveCurrentSessionCard/LiveCurrentSessionCard";
import LiveActiveEvaluatorsCard from "./components/LiveActiveEvaluatorsCard/LiveActiveEvaluatorsCard";
import LiveAlertsPanel from "./components/LiveAlertsPanel/LiveAlertsPanel";
import LiveRecentActivityCard from "./components/LiveRecentActivityCard/LiveRecentActivityCard";
import LiveEventJourneyCard from "./components/LiveEventJourneyCard/LiveEventJourneyCard";
import LiveEventInfoCard from "./components/LiveEventInfoCard/LiveEventInfoCard";
import LiveEventLocationCard from "./components/LiveEventLocationCard/LiveEventLocationCard";

const CurrentEventLiveGeneralPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { onlineIds } = useLiveEventPresence(event);
  const {
    currentSession,
    freeSession,
    groups: sessionGroups,
    isLoading: isSessionLoading,
  } = useLiveCurrentSession(event?.id);
  const { activeEvaluations, isLoading: isEvaluatorsLoading } =
    useLiveEventActiveEvaluations(event?.id);
  const { activities, isLoading: isActivitiesLoading } = useLiveEventActivities(
    event?.id,
    { limit: 5 },
  );

  if (!event) return null;

  const location = event.location;
  const hasLocation = !!(
    location &&
    (location.name ||
      location.address ||
      (typeof location.latitude === "number" &&
        typeof location.longitude === "number"))
  );

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <LiveStatsOverview event={event} />

        <SectionGrid className={styles.sessionRow} fullHeight={false} gap="md">
          <SectionGridItem>
            <LiveCurrentSessionCard
              eventId={event.id}
              session={currentSession}
              freeSession={freeSession}
              groups={sessionGroups}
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

        <LiveAlertsPanel />

        <SectionGrid className={styles.infoRow} fullHeight={false} gap="md">
          <SectionGridItem fullRow={!hasLocation}>
            <LiveEventInfoCard event={event} />
          </SectionGridItem>
          {hasLocation && (
            <SectionGridItem>
              <LiveEventLocationCard location={location} />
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
            <LiveEventJourneyCard event={event} />
          </SectionGridItem>
        </SectionGrid>

        {event.period && event.occurrences.length > 0 && (
          <PageSectionCard
            title="Calendário do Evento"
            icon={TbCalendarEvent}
            iconSize={18}
          >
            <LiveEventOccurrenceCalendar
              eventId={event.id}
              eventName={event.name}
              occurrences={event.occurrences}
              period={event.period}
              extendedEndAt={
                isEventEndExtended(event) ? getScheduledEndAt(event) : null
              }
              initialDate={event.effectiveStartAt}
              canManageResources={event.permissions.canManageResources === true}
            />
          </PageSectionCard>
        )}
      </div>
    </div>
  );
};

export default CurrentEventLiveGeneralPage;
