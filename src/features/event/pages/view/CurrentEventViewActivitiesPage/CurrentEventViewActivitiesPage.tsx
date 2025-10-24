import React, { useEffect, useState } from "react";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import FormGroup from "@/shared/components/form/FormGroup";
import { useCurrentEventView } from "@/features/event/contexts/CurrentEventViewContext/useCurrentEventView";
import styles from "./CurrentEventViewActivitiesPage.module.scss";
import { ActivityBase } from "@/shared/types/features/activity/activity.types";
import EventActivitiesList from "../../../components/view/activities/EventActivitiyList";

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
    <FormCustomWrapper className={styles.wrapper}>
      <FormGroup
        title="Atividades do Evento"
        groupIcon="FaBell"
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
      </FormGroup>
    </FormCustomWrapper>
  );
};

export default CurrentEventViewActivitiesPage;