import React, { useEffect, useState } from "react";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import styles from "./CurrentEventViewActivitiesPage.module.scss";
import { ActivityBase } from "@/shared/types/features/activity/activity.types";
import EventActivitiesList from "./components/EventActivitiyList";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";
import { FaBell } from "react-icons/fa6";

const CurrentEventViewActivitiesPage: React.FC = () => {
  const { publicEvent, eventActivities, isLoading } = useCurrentEventView();
  const [localActivities, setLocalActivities] = useState<ActivityBase[]>([]);

  useEffect(() => {
    setLocalActivities(eventActivities ?? []);
  }, [eventActivities]);

  const initialLoading = isLoading;

  if (!publicEvent && isLoading) return null;

  const handleActivityClick = (activity: ActivityBase) => {
    console.log("Activity clicked:", activity);
  };

  const total = localActivities?.length ?? 0;

  return (
    <CustomWrapper className={styles.wrapper}>
      <ContentGroup
        title="Atividades do Evento"
        groupIcon={<FaBell color="currentColor" />}
        groupIconSize={20}
        hasDivider={true}
        className={styles.group}
        smallContent={
          <div className={styles.headerSmall}>
            <small className={styles.totalText}>
              {total} atividade{total !== 1 ? "s" : ""}
            </small>
          </div>
        }
      >
        <div className={styles.inner}>
          <EventActivitiesList
            activities={localActivities}
            eventName={publicEvent?.name}
            onActivityClick={handleActivityClick}
            initialLoading={initialLoading}
          />
        </div>
      </ContentGroup>
    </CustomWrapper>
  );
};

export default CurrentEventViewActivitiesPage;
