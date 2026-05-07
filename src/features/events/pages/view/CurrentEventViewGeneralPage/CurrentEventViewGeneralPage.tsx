import React from "react";
import styles from "./CurrentEventViewGeneralPage.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import BasicInfoSection from "./components/GeneralSections/BasicInfoSection";
import PeriodSection from "./components/GeneralSections/PeriodSection";
import LocationSection from "./components/GeneralSections/LocationSection";
import ResourcesSection from "./components/GeneralSections/ResourcesSection";
import StatusSection from "./components/GeneralSections/StatusSection";
import { useCurrentEventView } from "@/features/events/contexts/CurrentEventViewContext/useCurrentEventView";

const CurrentEventViewGeneralPage: React.FC = () => {
  const { publicEvent, compactResources } = useCurrentEventView();

  if (!publicEvent) {
    return null;
  }

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <CustomWrapper>
          <StatusSection publicEvent={publicEvent} />
        </CustomWrapper>

        <CustomWrapper>
          <BasicInfoSection publicEvent={publicEvent} />
        </CustomWrapper>

        {publicEvent.period && (
          <CustomWrapper>
            <PeriodSection period={publicEvent.period} />
          </CustomWrapper>
        )}
        {publicEvent.location && (
          <CustomWrapper>
            <LocationSection location={publicEvent.location} />
          </CustomWrapper>
        )}

        <CustomWrapper>
          <ResourcesSection
            publicEvent={publicEvent}
            resources={compactResources}
          />
        </CustomWrapper>
      </div>
    </div>
  );
};

export default CurrentEventViewGeneralPage;
